package dbimport

// Config holds settings for database imports.
type Config struct {
	MaxUploadBytes int64  `yaml:"max_upload_bytes" desc:"Largest file that can be uploaded for import, in bytes; 0 means no limit" ui:"extras"`
	UploadDir      string `yaml:"upload_dir" desc:"Folder where uploads wait while they are checked and imported; empty uses the system temp folder. It needs room for your largest file" ui:"extras"`
}

// NewDefaultConfig returns safe defaults for the import feature.
func NewDefaultConfig() Config {
	return Config{
		MaxUploadBytes: 25 * 1024 * 1024 * 1024, // 25 GB
	}
}
