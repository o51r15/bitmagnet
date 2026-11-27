#!/bin/bash
# ============================================================
# bitmagnet — Disk Usage Guardian (M0.6)
# ============================================================
# Run this as a cron job on your Docker host to monitor the
# Postgres data volume and stop the DHT crawler before disk
# exhaustion kills Postgres non-gracefully.
#
# Optional: the app has a built-in guard (storage_guard.max_database_size)
# that pauses DHT ingestion at a database size limit without stopping
# anything. This script is a host-level backstop for a nearly full disk.
#
# Cron example (check every 15 minutes):
#   */15 * * * * /path/to/disk-check.sh /path/to/postgres-data >> /var/log/bitmagnet-disk.log 2>&1
#
# Usage:
#   ./disk-check.sh <postgres_data_dir> [threshold_percent]   default threshold: 85
#   (or set BITMAGNET_DATA_DIR instead of the first argument)
# ============================================================

DATA_DIR="${1:-$BITMAGNET_DATA_DIR}"
THRESHOLD=${2:-85}

if [ -z "$DATA_DIR" ]; then
    echo "usage: $0 <postgres_data_dir> [threshold_percent]  (or set BITMAGNET_DATA_DIR)" >&2
    exit 64
fi
BITMAGNET_CONTAINER="${BITMAGNET_CONTAINER_NAME:-bitmagnet}"
LOG_PREFIX="[bitmagnet disk-check]"

# Get current disk usage percentage for the data directory
DISK_USE=$(df "$DATA_DIR" 2>/dev/null | awk 'NR==2 {print $5}' | tr -d '%')

if [ -z "$DISK_USE" ]; then
    echo "$LOG_PREFIX ERROR: could not read disk usage for $DATA_DIR"
    exit 1
fi

echo "$LOG_PREFIX Disk usage: ${DISK_USE}% (threshold: ${THRESHOLD}%)"

if [ "$DISK_USE" -ge "$THRESHOLD" ]; then
    echo "$LOG_PREFIX WARNING: disk usage ${DISK_USE}% >= threshold ${THRESHOLD}%"
    echo "$LOG_PREFIX Stopping DHT crawler to prevent disk exhaustion..."

    # Stop just the bitmagnet container — Postgres keeps running so data
    # is not corrupted. The crawler can be restarted manually after cleanup.
    # -t 30: give the process 30s to flush in-flight DB operations before SIGKILL.
    if docker stop -t 30 "$BITMAGNET_CONTAINER" 2>/dev/null; then
        # docker stop returns 0 even when the container was already stopped,
        # so verify the actual state rather than trusting the exit code.
        STATUS=$(docker inspect --format='{{.State.Status}}' "$BITMAGNET_CONTAINER" 2>/dev/null)
        if [ "$STATUS" = "exited" ]; then
            echo "$LOG_PREFIX $BITMAGNET_CONTAINER stopped successfully."
        else
            echo "$LOG_PREFIX WARNING: stop returned 0 but container state is '$STATUS'"
        fi
        echo "$LOG_PREFIX Free up space, then restart with: docker start $BITMAGNET_CONTAINER"
    else
        echo "$LOG_PREFIX ERROR: failed to stop $BITMAGNET_CONTAINER (not running?)"
    fi
    exit 2
fi

exit 0
