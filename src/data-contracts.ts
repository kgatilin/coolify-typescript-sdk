/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** Application model */
export interface Application {
  /** Base directory for all commands. */
  base_directory?: string;
  /** Build command. */
  build_command?: string;
  /** Build pack. */
  build_pack?: ApplicationBuildPackEnum;
  /** How Coolify parse the compose file. */
  compose_parsing_version?: string;
  /** Configuration hash. */
  config_hash?: string;
  /**
   * The date and time when the application was created.
   * @format date-time
   */
  created_at?: string;
  /** Custom docker run options. */
  custom_docker_run_options?: string | null;
  /** Custom healthcheck found. */
  custom_healthcheck_found?: boolean;
  /** Custom labels. */
  custom_labels?: string | null;
  /** Network aliases for Docker container. */
  custom_network_aliases?: string | null;
  /** Custom Nginx configuration base64 encoded. */
  custom_nginx_configuration?: string | null;
  /**
   * The date and time when the application was deleted.
   * @format date-time
   */
  deleted_at?: string | null;
  /** The application description. */
  description?: string | null;
  /** Destination identifier. */
  destination_id?: number;
  /** Destination type. */
  destination_type?: string;
  /** Docker compose content. Used for docker compose build pack. */
  docker_compose?: string | null;
  /** Docker compose custom build command. */
  docker_compose_custom_build_command?: string | null;
  /** Docker compose custom start command. */
  docker_compose_custom_start_command?: string | null;
  /** Docker compose domains. */
  docker_compose_domains?: string | null;
  /** Docker compose location. */
  docker_compose_location?: string;
  /** Docker compose raw content. */
  docker_compose_raw?: string | null;
  /** Docker registry image name. */
  docker_registry_image_name?: string | null;
  /** Docker registry image tag. */
  docker_registry_image_tag?: string | null;
  /** Dockerfile content. Used for dockerfile build pack. */
  dockerfile?: string | null;
  /** Dockerfile location. */
  dockerfile_location?: string;
  /** Dockerfile target build. */
  dockerfile_target_build?: string | null;
  /** Environment identifier. */
  environment_id?: number;
  /** The application domains. */
  fqdn?: string | null;
  /** Git branch. */
  git_branch?: string;
  /** Git commit SHA. */
  git_commit_sha?: string;
  /** Git full URL. */
  git_full_url?: string | null;
  /** Git repository URL. */
  git_repository?: string;
  /** Health check command for CMD type. */
  health_check_command?: string | null;
  /** Health check enabled. */
  health_check_enabled?: boolean;
  /** Health check host. */
  health_check_host?: string | null;
  /** Health check interval in seconds. */
  health_check_interval?: number;
  /** Health check method. */
  health_check_method?: string;
  /** Health check path. */
  health_check_path?: string;
  /** Health check port. */
  health_check_port?: string | null;
  /** Health check response text. */
  health_check_response_text?: string | null;
  /** Health check retries count. */
  health_check_retries?: number;
  /** Health check return code. */
  health_check_return_code?: number;
  /** Health check scheme. */
  health_check_scheme?: string;
  /** Health check start period in seconds. */
  health_check_start_period?: number;
  /** Health check timeout in seconds. */
  health_check_timeout?: number;
  /** Health check type: http or cmd. */
  health_check_type?: ApplicationHealthCheckTypeEnum;
  /** Password for HTTP Basic Authentication */
  http_basic_auth_password?: string | null;
  /** Username for HTTP Basic Authentication */
  http_basic_auth_username?: string | null;
  /** The application identifier in the database. */
  id?: number;
  /** Install command. */
  install_command?: string;
  /** HTTP Basic Authentication enabled. */
  is_http_basic_auth_enabled?: boolean;
  /** CPU shares. */
  limits_cpu_shares?: number;
  /** CPU limit. */
  limits_cpus?: string;
  /** CPU set. */
  limits_cpuset?: string | null;
  /** Memory limit. */
  limits_memory?: string;
  /** Memory reservation. */
  limits_memory_reservation?: string;
  /** Memory swap limit. */
  limits_memory_swap?: string;
  /** Memory swappiness. */
  limits_memory_swappiness?: number;
  /** Manual webhook secret for Bitbucket. */
  manual_webhook_secret_bitbucket?: string | null;
  /** Manual webhook secret for Gitea. */
  manual_webhook_secret_gitea?: string | null;
  /** Manual webhook secret for GitHub. */
  manual_webhook_secret_github?: string | null;
  /** Manual webhook secret for GitLab. */
  manual_webhook_secret_gitlab?: string | null;
  /** The application name. */
  name?: string;
  /** Ports exposes. */
  ports_exposes?: string;
  /** Ports mappings. */
  ports_mappings?: string | null;
  /** Post deployment command. */
  post_deployment_command?: string | null;
  /** Post deployment command container. */
  post_deployment_command_container?: string | null;
  /** Pre deployment command. */
  pre_deployment_command?: string | null;
  /** Pre deployment command container. */
  pre_deployment_command_container?: string | null;
  /** Preview URL template. */
  preview_url_template?: string;
  /** Private key identifier. */
  private_key_id?: number | null;
  /** Publish directory. */
  publish_directory?: string;
  /** How to set redirect with Traefik / Caddy. www<->non-www. */
  redirect?: ApplicationRedirectEnum;
  /** The repository project identifier. */
  repository_project_id?: number | null;
  /** Source identifier. */
  source_id?: number | null;
  /** Start command. */
  start_command?: string;
  /** Static image used when static site is deployed. */
  static_image?: string;
  /** Application status. */
  status?: string;
  /** Swarm placement constraints. Only used for swarm deployments. */
  swarm_placement_constraints?: string | null;
  /** Swarm replicas. Only used for swarm deployments. */
  swarm_replicas?: number | null;
  /**
   * The date and time when the application was last updated.
   * @format date-time
   */
  updated_at?: string;
  /** The application UUID. */
  uuid?: string;
  /** Watch paths. */
  watch_paths?: string | null;
}

/** Build pack. */
export enum ApplicationBuildPackEnum {
  Nixpacks = "nixpacks",
  Static = "static",
  Dockerfile = "dockerfile",
  Dockercompose = "dockercompose",
}

/** Project model */
export interface ApplicationDeploymentQueue {
  application_id?: string;
  application_name?: string;
  commit?: string;
  commit_message?: string;
  created_at?: string;
  current_process_id?: string;
  deployment_url?: string;
  deployment_uuid?: string;
  destination_id?: string;
  force_rebuild?: boolean;
  git_type?: string;
  id?: number;
  is_api?: boolean;
  is_webhook?: boolean;
  logs?: string;
  only_this_server?: boolean;
  pull_request_id?: number;
  restart_only?: boolean;
  rollback?: boolean;
  server_id?: number;
  server_name?: string;
  status?: string;
  updated_at?: string;
}

/** Health check type: http or cmd. */
export enum ApplicationHealthCheckTypeEnum {
  Http = "http",
  Cmd = "cmd",
}

/** How to set redirect with Traefik / Caddy. www<->non-www. */
export enum ApplicationRedirectEnum {
  Www = "www",
  NonWww = "non-www",
  Both = "both",
}

export interface CancelDeploymentByUuidData {
  /** @example "cm37r6cqj000008jm0veg5tkm" */
  deployment_uuid?: string;
  /** @example "Deployment cancelled successfully." */
  message?: string;
  /** @example "cancelled-by-user" */
  status?: string;
}

export type CancelDeploymentByUuidError =
  | {
      /** @example "Deployment cannot be cancelled. Current status: finished" */
      message?: string;
    }
  | {
      /** @example "You do not have permission to cancel this deployment." */
      message?: string;
    };

export interface CancelDeploymentByUuidParams {
  /** Deployment UUID */
  uuid: string;
}

export interface CreateCloudTokenData {
  /**
   * The UUID of the token.
   * @example "og888os"
   */
  uuid?: string;
}

/** Cloud provider token details */
export interface CreateCloudTokenPayload {
  /**
   * A friendly name for the token.
   * @example "My Hetzner Token"
   */
  name: string;
  /**
   * The cloud provider.
   * @example "hetzner"
   */
  provider: CreateCloudTokenProviderEnum;
  /**
   * The API token for the cloud provider.
   * @example "your-api-token-here"
   */
  token: string;
}

/**
 * The cloud provider.
 * @example "hetzner"
 */
export enum CreateCloudTokenProviderEnum {
  Hetzner = "hetzner",
  Digitalocean = "digitalocean",
}

export interface CreateDatabaseBackupData {
  /** @example "Backup configuration created successfully." */
  message?: string;
  /**
   * @format uuid
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  uuid?: string;
}

export interface CreateDatabaseBackupParams {
  /** UUID of the database. */
  uuid: string;
}

/** Backup configuration data */
export interface CreateDatabaseBackupPayload {
  /** Number of backups to retain in S3 */
  database_backup_retention_amount_s3?: number;
  /** Number of days to retain backups in S3 */
  database_backup_retention_days_s3?: number;
  /** Max storage (MB) for S3 backups */
  database_backup_retention_max_storage_s3?: number;
  /** S3 storage UUID (required if save_s3 is true) */
  s3_storage_uuid?: string;
  /**
   * Whether to save backups to S3
   * @default false
   */
  save_s3?: boolean;
  /** Whether to trigger backup immediately after creation */
  backup_now?: boolean;
  /** Number of backups to retain locally */
  database_backup_retention_amount_locally?: number;
  /** Number of days to retain backups locally */
  database_backup_retention_days_locally?: number;
  /** Max storage (MB) for local backups */
  database_backup_retention_max_storage_locally?: number;
  /** Comma separated list of databases to backup */
  databases_to_backup?: string;
  /**
   * Whether to dump all databases
   * @default false
   */
  dump_all?: boolean;
  /**
   * Whether the backup is enabled
   * @default true
   */
  enabled?: boolean;
  /** Backup frequency (cron expression or: every_minute, hourly, daily, weekly, monthly, yearly) */
  frequency: string;
}

export type CreateDatabaseClickhouseData = any;

/** Database data */
export interface CreateDatabaseClickhousePayload {
  /** Clickhouse admin password */
  clickhouse_admin_password?: string;
  /** Clickhouse admin user */
  clickhouse_admin_user?: string;
  /** Description of the database */
  description?: string;
  /** UUID of the destination if the server has multiple destinations */
  destination_uuid?: string;
  /** Name of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** UUID of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Docker Image of the database */
  image?: string;
  /** Instant deploy the database */
  instant_deploy?: boolean;
  /** Is the database public? */
  is_public?: boolean;
  /** CPU shares of the database */
  limits_cpu_shares?: number;
  /** CPU limit of the database */
  limits_cpus?: string;
  /** CPU set of the database */
  limits_cpuset?: string;
  /** Memory limit of the database */
  limits_memory?: string;
  /** Memory reservation of the database */
  limits_memory_reservation?: string;
  /** Memory swap limit of the database */
  limits_memory_swap?: string;
  /** Memory swappiness of the database */
  limits_memory_swappiness?: number;
  /** Name of the database */
  name?: string;
  /** UUID of the project */
  project_uuid: string;
  /** Public port of the database */
  public_port?: number;
  /** UUID of the server */
  server_uuid: string;
}

export type CreateDatabaseDragonflyData = any;

/** Database data */
export interface CreateDatabaseDragonflyPayload {
  /** Description of the database */
  description?: string;
  /** UUID of the destination if the server has multiple destinations */
  destination_uuid?: string;
  /** DragonFly password */
  dragonfly_password?: string;
  /** Name of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** UUID of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Docker Image of the database */
  image?: string;
  /** Instant deploy the database */
  instant_deploy?: boolean;
  /** Is the database public? */
  is_public?: boolean;
  /** CPU shares of the database */
  limits_cpu_shares?: number;
  /** CPU limit of the database */
  limits_cpus?: string;
  /** CPU set of the database */
  limits_cpuset?: string;
  /** Memory limit of the database */
  limits_memory?: string;
  /** Memory reservation of the database */
  limits_memory_reservation?: string;
  /** Memory swap limit of the database */
  limits_memory_swap?: string;
  /** Memory swappiness of the database */
  limits_memory_swappiness?: number;
  /** Name of the database */
  name?: string;
  /** UUID of the project */
  project_uuid: string;
  /** Public port of the database */
  public_port?: number;
  /** UUID of the server */
  server_uuid: string;
}

export type CreateDatabaseKeydbData = any;

/** Database data */
export interface CreateDatabaseKeydbPayload {
  /** Description of the database */
  description?: string;
  /** UUID of the destination if the server has multiple destinations */
  destination_uuid?: string;
  /** Name of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** UUID of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Docker Image of the database */
  image?: string;
  /** Instant deploy the database */
  instant_deploy?: boolean;
  /** Is the database public? */
  is_public?: boolean;
  /** KeyDB conf */
  keydb_conf?: string;
  /** KeyDB password */
  keydb_password?: string;
  /** CPU shares of the database */
  limits_cpu_shares?: number;
  /** CPU limit of the database */
  limits_cpus?: string;
  /** CPU set of the database */
  limits_cpuset?: string;
  /** Memory limit of the database */
  limits_memory?: string;
  /** Memory reservation of the database */
  limits_memory_reservation?: string;
  /** Memory swap limit of the database */
  limits_memory_swap?: string;
  /** Memory swappiness of the database */
  limits_memory_swappiness?: number;
  /** Name of the database */
  name?: string;
  /** UUID of the project */
  project_uuid: string;
  /** Public port of the database */
  public_port?: number;
  /** UUID of the server */
  server_uuid: string;
}

export type CreateDatabaseMariadbData = any;

/** Database data */
export interface CreateDatabaseMariadbPayload {
  /** Description of the database */
  description?: string;
  /** UUID of the destination if the server has multiple destinations */
  destination_uuid?: string;
  /** Name of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** UUID of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Docker Image of the database */
  image?: string;
  /** Instant deploy the database */
  instant_deploy?: boolean;
  /** Is the database public? */
  is_public?: boolean;
  /** CPU shares of the database */
  limits_cpu_shares?: number;
  /** CPU limit of the database */
  limits_cpus?: string;
  /** CPU set of the database */
  limits_cpuset?: string;
  /** Memory limit of the database */
  limits_memory?: string;
  /** Memory reservation of the database */
  limits_memory_reservation?: string;
  /** Memory swap limit of the database */
  limits_memory_swap?: string;
  /** Memory swappiness of the database */
  limits_memory_swappiness?: number;
  /** MariaDB conf */
  mariadb_conf?: string;
  /** MariaDB database */
  mariadb_database?: string;
  /** MariaDB password */
  mariadb_password?: string;
  /** MariaDB root password */
  mariadb_root_password?: string;
  /** MariaDB user */
  mariadb_user?: string;
  /** Name of the database */
  name?: string;
  /** UUID of the project */
  project_uuid: string;
  /** Public port of the database */
  public_port?: number;
  /** UUID of the server */
  server_uuid: string;
}

export type CreateDatabaseMongodbData = any;

/** Database data */
export interface CreateDatabaseMongodbPayload {
  /** Description of the database */
  description?: string;
  /** UUID of the destination if the server has multiple destinations */
  destination_uuid?: string;
  /** Name of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** UUID of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Docker Image of the database */
  image?: string;
  /** Instant deploy the database */
  instant_deploy?: boolean;
  /** Is the database public? */
  is_public?: boolean;
  /** CPU shares of the database */
  limits_cpu_shares?: number;
  /** CPU limit of the database */
  limits_cpus?: string;
  /** CPU set of the database */
  limits_cpuset?: string;
  /** Memory limit of the database */
  limits_memory?: string;
  /** Memory reservation of the database */
  limits_memory_reservation?: string;
  /** Memory swap limit of the database */
  limits_memory_swap?: string;
  /** Memory swappiness of the database */
  limits_memory_swappiness?: number;
  /** MongoDB conf */
  mongo_conf?: string;
  /** MongoDB initdb root username */
  mongo_initdb_root_username?: string;
  /** Name of the database */
  name?: string;
  /** UUID of the project */
  project_uuid: string;
  /** Public port of the database */
  public_port?: number;
  /** UUID of the server */
  server_uuid: string;
}

export type CreateDatabaseMysqlData = any;

/** Database data */
export interface CreateDatabaseMysqlPayload {
  /** Description of the database */
  description?: string;
  /** UUID of the destination if the server has multiple destinations */
  destination_uuid?: string;
  /** Name of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** UUID of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Docker Image of the database */
  image?: string;
  /** Instant deploy the database */
  instant_deploy?: boolean;
  /** Is the database public? */
  is_public?: boolean;
  /** CPU shares of the database */
  limits_cpu_shares?: number;
  /** CPU limit of the database */
  limits_cpus?: string;
  /** CPU set of the database */
  limits_cpuset?: string;
  /** Memory limit of the database */
  limits_memory?: string;
  /** Memory reservation of the database */
  limits_memory_reservation?: string;
  /** Memory swap limit of the database */
  limits_memory_swap?: string;
  /** Memory swappiness of the database */
  limits_memory_swappiness?: number;
  /** MySQL conf */
  mysql_conf?: string;
  /** MySQL database */
  mysql_database?: string;
  /** MySQL password */
  mysql_password?: string;
  /** MySQL root password */
  mysql_root_password?: string;
  /** MySQL user */
  mysql_user?: string;
  /** Name of the database */
  name?: string;
  /** UUID of the project */
  project_uuid: string;
  /** Public port of the database */
  public_port?: number;
  /** UUID of the server */
  server_uuid: string;
}

export type CreateDatabasePostgresqlData = any;

/** Database data */
export interface CreateDatabasePostgresqlPayload {
  /** Description of the database */
  description?: string;
  /** UUID of the destination if the server has multiple destinations */
  destination_uuid?: string;
  /** Name of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** UUID of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Docker Image of the database */
  image?: string;
  /** Instant deploy the database */
  instant_deploy?: boolean;
  /** Is the database public? */
  is_public?: boolean;
  /** CPU shares of the database */
  limits_cpu_shares?: number;
  /** CPU limit of the database */
  limits_cpus?: string;
  /** CPU set of the database */
  limits_cpuset?: string;
  /** Memory limit of the database */
  limits_memory?: string;
  /** Memory reservation of the database */
  limits_memory_reservation?: string;
  /** Memory swap limit of the database */
  limits_memory_swap?: string;
  /** Memory swappiness of the database */
  limits_memory_swappiness?: number;
  /** Name of the database */
  name?: string;
  /** PostgreSQL conf */
  postgres_conf?: string;
  /** PostgreSQL database */
  postgres_db?: string;
  /** PostgreSQL host auth method */
  postgres_host_auth_method?: string;
  /** PostgreSQL initdb args */
  postgres_initdb_args?: string;
  /** PostgreSQL password */
  postgres_password?: string;
  /** PostgreSQL user */
  postgres_user?: string;
  /** UUID of the project */
  project_uuid: string;
  /** Public port of the database */
  public_port?: number;
  /** UUID of the server */
  server_uuid: string;
}

export type CreateDatabaseRedisData = any;

/** Database data */
export interface CreateDatabaseRedisPayload {
  /** Description of the database */
  description?: string;
  /** UUID of the destination if the server has multiple destinations */
  destination_uuid?: string;
  /** Name of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** UUID of the environment. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Docker Image of the database */
  image?: string;
  /** Instant deploy the database */
  instant_deploy?: boolean;
  /** Is the database public? */
  is_public?: boolean;
  /** CPU shares of the database */
  limits_cpu_shares?: number;
  /** CPU limit of the database */
  limits_cpus?: string;
  /** CPU set of the database */
  limits_cpuset?: string;
  /** Memory limit of the database */
  limits_memory?: string;
  /** Memory reservation of the database */
  limits_memory_reservation?: string;
  /** Memory swap limit of the database */
  limits_memory_swap?: string;
  /** Memory swappiness of the database */
  limits_memory_swappiness?: number;
  /** Name of the database */
  name?: string;
  /** UUID of the project */
  project_uuid: string;
  /** Public port of the database */
  public_port?: number;
  /** Redis conf */
  redis_conf?: string;
  /** Redis password */
  redis_password?: string;
  /** UUID of the server */
  server_uuid: string;
}

export interface CreateDockercomposeApplicationData {
  uuid?: string;
}

export type CreateDockercomposeApplicationError = {
  conflicts?: {
    /** @example "example.com" */
    domain?: string;
    /** @example "Domain example.com is already in use by application 'My Application'" */
    message?: string;
    /** @example "My Application" */
    resource_name?: string;
    /** @example "application" */
    resource_type?: CreateDockercomposeApplicationResourceTypeEnum;
    /** @example "abc123-def456" */
    resource_uuid?: string | null;
  }[];
  /** @example "Domain conflicts detected. Use force_domain_override=true to proceed." */
  message?: string;
  /** @example "Using the same domain for multiple resources can cause routing conflicts and unpredictable behavior." */
  warning?: string;
};

/** Application object that needs to be created. */
export interface CreateDockercomposeApplicationPayload {
  /** The flag to connect the service to the predefined Docker network. */
  connect_to_docker_network?: boolean;
  /** The application description. */
  description?: string;
  /** The destination UUID if the server has more than one destinations. */
  destination_uuid?: string;
  /** The Docker Compose raw content. */
  docker_compose_raw: string;
  /** The environment name. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** The environment UUID. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Force domain usage even if conflicts are detected. Default is false. */
  force_domain_override?: boolean;
  /** The flag to indicate if the application should be deployed instantly. */
  instant_deploy?: boolean;
  /**
   * Escape special characters in labels. By default, $ (and other chars) is escaped. So if you write $ in the labels, it will be saved as $$. If you want to use env variables inside the labels, turn this off.
   * @default true
   */
  is_container_label_escape_enabled?: boolean;
  /** The application name. */
  name?: string;
  /** The project UUID. */
  project_uuid: string;
  /** The server UUID. */
  server_uuid: string;
  /** Use build server. */
  use_build_server?: boolean | null;
}

/** @example "application" */
export enum CreateDockercomposeApplicationResourceTypeEnum {
  Application = "application",
  Service = "service",
  Instance = "instance",
}

/** The build pack type. */
export enum CreateDockerfileApplicationBuildPackEnum {
  Nixpacks = "nixpacks",
  Static = "static",
  Dockerfile = "dockerfile",
  Dockercompose = "dockercompose",
}

export interface CreateDockerfileApplicationData {
  uuid?: string;
}

export type CreateDockerfileApplicationError = {
  conflicts?: {
    /** @example "example.com" */
    domain?: string;
    /** @example "Domain example.com is already in use by application 'My Application'" */
    message?: string;
    /** @example "My Application" */
    resource_name?: string;
    /** @example "application" */
    resource_type?: CreateDockerfileApplicationResourceTypeEnum;
    /** @example "abc123-def456" */
    resource_uuid?: string | null;
  }[];
  /** @example "Domain conflicts detected. Use force_domain_override=true to proceed." */
  message?: string;
  /** @example "Using the same domain for multiple resources can cause routing conflicts and unpredictable behavior." */
  warning?: string;
};

/** Application object that needs to be created. */
export interface CreateDockerfileApplicationPayload {
  /**
   * If true and domains is empty, auto-generate a domain using the server's wildcard domain or sslip.io fallback. Default: true.
   * @default true
   */
  autogenerate_domain?: boolean;
  /** The base directory for all commands. */
  base_directory?: string;
  /** The build pack type. */
  build_pack?: CreateDockerfileApplicationBuildPackEnum;
  /** The flag to connect the service to the predefined Docker network. */
  connect_to_docker_network?: boolean;
  /** Custom docker run options. */
  custom_docker_run_options?: string;
  /** Custom labels. */
  custom_labels?: string;
  /** The application description. */
  description?: string;
  /** The destination UUID. */
  destination_uuid?: string;
  /** The docker registry image name. */
  docker_registry_image_name?: string;
  /** The docker registry image tag. */
  docker_registry_image_tag?: string;
  /** The Dockerfile content. */
  dockerfile: string;
  /** The application URLs in a comma-separated list. */
  domains?: string;
  /** The environment name. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** The environment UUID. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Force domain usage even if conflicts are detected. Default is false. */
  force_domain_override?: boolean;
  /** Health check enabled. */
  health_check_enabled?: boolean;
  /** Health check host. */
  health_check_host?: string | null;
  /** Health check interval in seconds. */
  health_check_interval?: number;
  /** Health check method. */
  health_check_method?: string;
  /** Health check path. */
  health_check_path?: string;
  /** Health check port. */
  health_check_port?: string | null;
  /** Health check response text. */
  health_check_response_text?: string | null;
  /** Health check retries count. */
  health_check_retries?: number;
  /** Health check return code. */
  health_check_return_code?: number;
  /** Health check scheme. */
  health_check_scheme?: string;
  /** Health check start period in seconds. */
  health_check_start_period?: number;
  /** Health check timeout in seconds. */
  health_check_timeout?: number;
  /** Password for HTTP Basic Authentication */
  http_basic_auth_password?: string | null;
  /** Username for HTTP Basic Authentication */
  http_basic_auth_username?: string | null;
  /** The flag to indicate if the application should be deployed instantly. */
  instant_deploy?: boolean;
  /**
   * Escape special characters in labels. By default, $ (and other chars) is escaped. So if you write $ in the labels, it will be saved as $$. If you want to use env variables inside the labels, turn this off.
   * @default true
   */
  is_container_label_escape_enabled?: boolean;
  /** The flag to indicate if HTTPS is forced. Defaults to true. */
  is_force_https_enabled?: boolean;
  /** HTTP Basic Authentication enabled. */
  is_http_basic_auth_enabled?: boolean;
  /** CPU shares. */
  limits_cpu_shares?: number;
  /** CPU limit. */
  limits_cpus?: string;
  /** CPU set. */
  limits_cpuset?: string | null;
  /** Memory limit. */
  limits_memory?: string;
  /** Memory reservation. */
  limits_memory_reservation?: string;
  /** Memory swap limit. */
  limits_memory_swap?: string;
  /** Memory swappiness. */
  limits_memory_swappiness?: number;
  /** Manual webhook secret for Bitbucket. */
  manual_webhook_secret_bitbucket?: string;
  /** Manual webhook secret for Gitea. */
  manual_webhook_secret_gitea?: string;
  /** Manual webhook secret for Github. */
  manual_webhook_secret_github?: string;
  /** Manual webhook secret for Gitlab. */
  manual_webhook_secret_gitlab?: string;
  /** The application name. */
  name?: string;
  /** The ports to expose. */
  ports_exposes?: string;
  /** The ports mappings. */
  ports_mappings?: string;
  /** Post deployment command. */
  post_deployment_command?: string;
  /** Post deployment command container. */
  post_deployment_command_container?: string;
  /** Pre deployment command. */
  pre_deployment_command?: string;
  /** Pre deployment command container. */
  pre_deployment_command_container?: string;
  /** The project UUID. */
  project_uuid: string;
  /** How to set redirect with Traefik / Caddy. www<->non-www. */
  redirect?: CreateDockerfileApplicationRedirectEnum;
  /** The server UUID. */
  server_uuid: string;
  /** Use build server. */
  use_build_server?: boolean | null;
}

/** How to set redirect with Traefik / Caddy. www<->non-www. */
export enum CreateDockerfileApplicationRedirectEnum {
  Www = "www",
  NonWww = "non-www",
  Both = "both",
}

/** @example "application" */
export enum CreateDockerfileApplicationResourceTypeEnum {
  Application = "application",
  Service = "service",
  Instance = "instance",
}

export interface CreateDockerimageApplicationData {
  uuid?: string;
}

export type CreateDockerimageApplicationError = {
  conflicts?: {
    /** @example "example.com" */
    domain?: string;
    /** @example "Domain example.com is already in use by application 'My Application'" */
    message?: string;
    /** @example "My Application" */
    resource_name?: string;
    /** @example "application" */
    resource_type?: CreateDockerimageApplicationResourceTypeEnum;
    /** @example "abc123-def456" */
    resource_uuid?: string | null;
  }[];
  /** @example "Domain conflicts detected. Use force_domain_override=true to proceed." */
  message?: string;
  /** @example "Using the same domain for multiple resources can cause routing conflicts and unpredictable behavior." */
  warning?: string;
};

/** Application object that needs to be created. */
export interface CreateDockerimageApplicationPayload {
  /**
   * If true and domains is empty, auto-generate a domain using the server's wildcard domain or sslip.io fallback. Default: true.
   * @default true
   */
  autogenerate_domain?: boolean;
  /** The flag to connect the service to the predefined Docker network. */
  connect_to_docker_network?: boolean;
  /** Custom docker run options. */
  custom_docker_run_options?: string;
  /** Custom labels. */
  custom_labels?: string;
  /** The application description. */
  description?: string;
  /** The destination UUID. */
  destination_uuid?: string;
  /** The docker registry image name. */
  docker_registry_image_name: string;
  /** The docker registry image tag. */
  docker_registry_image_tag?: string;
  /** The application URLs in a comma-separated list. */
  domains?: string;
  /** The environment name. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** The environment UUID. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Force domain usage even if conflicts are detected. Default is false. */
  force_domain_override?: boolean;
  /** Health check enabled. */
  health_check_enabled?: boolean;
  /** Health check host. */
  health_check_host?: string | null;
  /** Health check interval in seconds. */
  health_check_interval?: number;
  /** Health check method. */
  health_check_method?: string;
  /** Health check path. */
  health_check_path?: string;
  /** Health check port. */
  health_check_port?: string | null;
  /** Health check response text. */
  health_check_response_text?: string | null;
  /** Health check retries count. */
  health_check_retries?: number;
  /** Health check return code. */
  health_check_return_code?: number;
  /** Health check scheme. */
  health_check_scheme?: string;
  /** Health check start period in seconds. */
  health_check_start_period?: number;
  /** Health check timeout in seconds. */
  health_check_timeout?: number;
  /** Password for HTTP Basic Authentication */
  http_basic_auth_password?: string | null;
  /** Username for HTTP Basic Authentication */
  http_basic_auth_username?: string | null;
  /** The flag to indicate if the application should be deployed instantly. */
  instant_deploy?: boolean;
  /**
   * Escape special characters in labels. By default, $ (and other chars) is escaped. So if you write $ in the labels, it will be saved as $$. If you want to use env variables inside the labels, turn this off.
   * @default true
   */
  is_container_label_escape_enabled?: boolean;
  /** The flag to indicate if HTTPS is forced. Defaults to true. */
  is_force_https_enabled?: boolean;
  /** HTTP Basic Authentication enabled. */
  is_http_basic_auth_enabled?: boolean;
  /** CPU shares. */
  limits_cpu_shares?: number;
  /** CPU limit. */
  limits_cpus?: string;
  /** CPU set. */
  limits_cpuset?: string | null;
  /** Memory limit. */
  limits_memory?: string;
  /** Memory reservation. */
  limits_memory_reservation?: string;
  /** Memory swap limit. */
  limits_memory_swap?: string;
  /** Memory swappiness. */
  limits_memory_swappiness?: number;
  /** Manual webhook secret for Bitbucket. */
  manual_webhook_secret_bitbucket?: string;
  /** Manual webhook secret for Gitea. */
  manual_webhook_secret_gitea?: string;
  /** Manual webhook secret for Github. */
  manual_webhook_secret_github?: string;
  /** Manual webhook secret for Gitlab. */
  manual_webhook_secret_gitlab?: string;
  /** The application name. */
  name?: string;
  /** The ports to expose. */
  ports_exposes: string;
  /** The ports mappings. */
  ports_mappings?: string;
  /** Post deployment command. */
  post_deployment_command?: string;
  /** Post deployment command container. */
  post_deployment_command_container?: string;
  /** Pre deployment command. */
  pre_deployment_command?: string;
  /** Pre deployment command container. */
  pre_deployment_command_container?: string;
  /** The project UUID. */
  project_uuid: string;
  /** How to set redirect with Traefik / Caddy. www<->non-www. */
  redirect?: CreateDockerimageApplicationRedirectEnum;
  /** The server UUID. */
  server_uuid: string;
  /** Use build server. */
  use_build_server?: boolean | null;
}

/** How to set redirect with Traefik / Caddy. www<->non-www. */
export enum CreateDockerimageApplicationRedirectEnum {
  Www = "www",
  NonWww = "non-www",
  Both = "both",
}

/** @example "application" */
export enum CreateDockerimageApplicationResourceTypeEnum {
  Application = "application",
  Service = "service",
  Instance = "instance",
}

export interface CreateEnvByApplicationUuidData {
  /** @example "nc0k04gk8g0cgsk440g0koko" */
  uuid?: string;
}

export interface CreateEnvByApplicationUuidParams {
  /** UUID of the application. */
  uuid: string;
}

/** Env created. */
export interface CreateEnvByApplicationUuidPayload {
  /** The flag to indicate if the environment variable is a literal, nothing espaced. */
  is_literal?: boolean;
  /** The flag to indicate if the environment variable is multiline. */
  is_multiline?: boolean;
  /** The flag to indicate if the environment variable is used in preview deployments. */
  is_preview?: boolean;
  /** The flag to indicate if the environment variable's value is shown on the UI. */
  is_shown_once?: boolean;
  /** The key of the environment variable. */
  key?: string;
  /** The value of the environment variable. */
  value?: string;
}

export interface CreateEnvByServiceUuidData {
  /** @example "nc0k04gk8g0cgsk440g0koko" */
  uuid?: string;
}

export interface CreateEnvByServiceUuidParams {
  /** UUID of the service. */
  uuid: string;
}

/** Env created. */
export interface CreateEnvByServiceUuidPayload {
  /** The flag to indicate if the environment variable is a literal, nothing espaced. */
  is_literal?: boolean;
  /** The flag to indicate if the environment variable is multiline. */
  is_multiline?: boolean;
  /** The flag to indicate if the environment variable is used in preview deployments. */
  is_preview?: boolean;
  /** The flag to indicate if the environment variable's value is shown on the UI. */
  is_shown_once?: boolean;
  /** The key of the environment variable. */
  key?: string;
  /** The value of the environment variable. */
  value?: string;
}

export interface CreateEnvironmentData {
  /**
   * The UUID of the environment.
   * @example "env123"
   */
  uuid?: string;
}

export interface CreateEnvironmentParams {
  /** Project UUID */
  uuid: string;
}

/** Environment created. */
export interface CreateEnvironmentPayload {
  /** The name of the environment. */
  name?: string;
}

export interface CreateGithubAppData {
  api_url?: string;
  app_id?: number;
  client_id?: string;
  custom_port?: number;
  custom_user?: string;
  html_url?: string;
  id?: number;
  installation_id?: number;
  is_system_wide?: boolean;
  name?: string;
  organization?: string | null;
  private_key_id?: number;
  team_id?: number;
  uuid?: string;
}

/** GitHub app creation payload. */
export interface CreateGithubAppPayload {
  /** API URL for the GitHub app (e.g., https://api.github.com). */
  api_url: string;
  /** GitHub App ID from GitHub. */
  app_id: number;
  /** GitHub OAuth App Client ID. */
  client_id: string;
  /** GitHub OAuth App Client Secret. */
  client_secret: string;
  /** Custom port for SSH access (default: 22). */
  custom_port?: number;
  /** Custom user for SSH access (default: git). */
  custom_user?: string;
  /** HTML URL for the GitHub app (e.g., https://github.com). */
  html_url: string;
  /** GitHub Installation ID. */
  installation_id: number;
  /** Is this app system-wide (cloud only). */
  is_system_wide?: boolean;
  /** Name of the GitHub app. */
  name: string;
  /** Organization to associate the app with. */
  organization?: string | null;
  /** UUID of an existing private key for GitHub App authentication. */
  private_key_uuid: string;
  /** Webhook secret for GitHub webhooks. */
  webhook_secret?: string;
}

export interface CreateHetznerServerData {
  /** The Hetzner server ID. */
  hetzner_server_id?: number;
  /** The server IP address. */
  ip?: string;
  /**
   * The UUID of the server.
   * @example "og888os"
   */
  uuid?: string;
}

/** Hetzner server creation parameters */
export interface CreateHetznerServerPayload {
  /**
   * Enable IPv4 (default: true)
   * @example true
   */
  enable_ipv4?: boolean;
  /**
   * Enable IPv6 (default: true)
   * @example true
   */
  enable_ipv6?: boolean;
  /** Cloud-init YAML script (optional) */
  cloud_init_script?: string;
  /**
   * Deprecated: Use cloud_provider_token_uuid instead. Cloud provider token UUID.
   * @deprecated
   * @example "abc123"
   */
  cloud_provider_token_id?: string;
  /**
   * Cloud provider token UUID. Required if cloud_provider_token_id is not provided.
   * @example "abc123"
   */
  cloud_provider_token_uuid?: string;
  /** Additional Hetzner SSH key IDs */
  hetzner_ssh_key_ids?: number[];
  /**
   * Hetzner image ID
   * @example 15512617
   */
  image: number;
  /**
   * Validate server immediately after creation
   * @example false
   */
  instant_validate?: boolean;
  /**
   * Hetzner location name
   * @example "nbg1"
   */
  location: string;
  /**
   * Server name (auto-generated if not provided)
   * @example "my-server"
   */
  name?: string;
  /**
   * Private key UUID
   * @example "xyz789"
   */
  private_key_uuid: string;
  /**
   * Hetzner server type name
   * @example "cx11"
   */
  server_type: string;
}

/** The build pack type. */
export enum CreatePrivateDeployKeyApplicationBuildPackEnum {
  Nixpacks = "nixpacks",
  Static = "static",
  Dockerfile = "dockerfile",
  Dockercompose = "dockercompose",
}

export interface CreatePrivateDeployKeyApplicationData {
  uuid?: string;
}

export type CreatePrivateDeployKeyApplicationError = {
  conflicts?: {
    /** @example "example.com" */
    domain?: string;
    /** @example "Domain example.com is already in use by application 'My Application'" */
    message?: string;
    /** @example "My Application" */
    resource_name?: string;
    /** @example "application" */
    resource_type?: CreatePrivateDeployKeyApplicationResourceTypeEnum;
    /** @example "abc123-def456" */
    resource_uuid?: string | null;
  }[];
  /** @example "Domain conflicts detected. Use force_domain_override=true to proceed." */
  message?: string;
  /** @example "Using the same domain for multiple resources can cause routing conflicts and unpredictable behavior." */
  warning?: string;
};

/** Application object that needs to be created. */
export interface CreatePrivateDeployKeyApplicationPayload {
  /**
   * If true and domains is empty, auto-generate a domain using the server's wildcard domain or sslip.io fallback. Default: true.
   * @default true
   */
  autogenerate_domain?: boolean;
  /** The base directory for all commands. */
  base_directory?: string;
  /** The build command. */
  build_command?: string;
  /** The build pack type. */
  build_pack: CreatePrivateDeployKeyApplicationBuildPackEnum;
  /** The flag to connect the service to the predefined Docker network. */
  connect_to_docker_network?: boolean;
  /** Custom docker run options. */
  custom_docker_run_options?: string;
  /** Custom labels. */
  custom_labels?: string;
  /** The application description. */
  description?: string;
  /** The destination UUID. */
  destination_uuid?: string;
  /** The Docker Compose custom build command. */
  docker_compose_custom_build_command?: string;
  /** The Docker Compose custom start command. */
  docker_compose_custom_start_command?: string;
  /** Array of URLs to be applied to containers of a dockercompose application. */
  docker_compose_domains?: {
    /** Comma-separated list of URLs (e.g. "http://app.coolify.io,https://app2.coolify.io") */
    domain?: string;
    /** The service name as defined in docker-compose. */
    name?: string;
  }[];
  /** The Docker Compose location. */
  docker_compose_location?: string;
  /** The docker registry image name. */
  docker_registry_image_name?: string;
  /** The docker registry image tag. */
  docker_registry_image_tag?: string;
  /** The Dockerfile content. */
  dockerfile?: string;
  /** The Dockerfile location in the repository. */
  dockerfile_location?: string;
  /** The application URLs in a comma-separated list. */
  domains?: string;
  /** The environment name. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** The environment UUID. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Force domain usage even if conflicts are detected. Default is false. */
  force_domain_override?: boolean;
  /** The git branch. */
  git_branch: string;
  /** The git commit SHA. */
  git_commit_sha?: string;
  /** The git repository URL. */
  git_repository: string;
  /** Health check enabled. */
  health_check_enabled?: boolean;
  /** Health check host. */
  health_check_host?: string | null;
  /** Health check interval in seconds. */
  health_check_interval?: number;
  /** Health check method. */
  health_check_method?: string;
  /** Health check path. */
  health_check_path?: string;
  /** Health check port. */
  health_check_port?: string | null;
  /** Health check response text. */
  health_check_response_text?: string | null;
  /** Health check retries count. */
  health_check_retries?: number;
  /** Health check return code. */
  health_check_return_code?: number;
  /** Health check scheme. */
  health_check_scheme?: string;
  /** Health check start period in seconds. */
  health_check_start_period?: number;
  /** Health check timeout in seconds. */
  health_check_timeout?: number;
  /** Password for HTTP Basic Authentication */
  http_basic_auth_password?: string | null;
  /** Username for HTTP Basic Authentication */
  http_basic_auth_username?: string | null;
  /** The install command. */
  install_command?: string;
  /** The flag to indicate if the application should be deployed instantly. */
  instant_deploy?: boolean;
  /** The flag to indicate if auto-deploy is enabled on git push. Defaults to true. */
  is_auto_deploy_enabled?: boolean;
  /**
   * Escape special characters in labels. By default, $ (and other chars) is escaped. So if you write $ in the labels, it will be saved as $$. If you want to use env variables inside the labels, turn this off.
   * @default true
   */
  is_container_label_escape_enabled?: boolean;
  /** The flag to indicate if HTTPS is forced. Defaults to true. */
  is_force_https_enabled?: boolean;
  /** HTTP Basic Authentication enabled. */
  is_http_basic_auth_enabled?: boolean;
  /** The flag to indicate if the application is a single-page application (SPA). Only relevant when is_static is true. */
  is_spa?: boolean;
  /** The flag to indicate if the application is static. */
  is_static?: boolean;
  /** CPU shares. */
  limits_cpu_shares?: number;
  /** CPU limit. */
  limits_cpus?: string;
  /** CPU set. */
  limits_cpuset?: string | null;
  /** Memory limit. */
  limits_memory?: string;
  /** Memory reservation. */
  limits_memory_reservation?: string;
  /** Memory swap limit. */
  limits_memory_swap?: string;
  /** Memory swappiness. */
  limits_memory_swappiness?: number;
  /** Manual webhook secret for Bitbucket. */
  manual_webhook_secret_bitbucket?: string;
  /** Manual webhook secret for Gitea. */
  manual_webhook_secret_gitea?: string;
  /** Manual webhook secret for Github. */
  manual_webhook_secret_github?: string;
  /** Manual webhook secret for Gitlab. */
  manual_webhook_secret_gitlab?: string;
  /** The application name. */
  name?: string;
  /** The ports to expose. */
  ports_exposes: string;
  /** The ports mappings. */
  ports_mappings?: string;
  /** Post deployment command. */
  post_deployment_command?: string;
  /** Post deployment command container. */
  post_deployment_command_container?: string;
  /** Pre deployment command. */
  pre_deployment_command?: string;
  /** Pre deployment command container. */
  pre_deployment_command_container?: string;
  /** The private key UUID. */
  private_key_uuid: string;
  /** The project UUID. */
  project_uuid: string;
  /** The publish directory. */
  publish_directory?: string;
  /** How to set redirect with Traefik / Caddy. www<->non-www. */
  redirect?: CreatePrivateDeployKeyApplicationRedirectEnum;
  /** The server UUID. */
  server_uuid: string;
  /** The start command. */
  start_command?: string;
  /** The static image. */
  static_image?: CreatePrivateDeployKeyApplicationStaticImageEnum;
  /** Use build server. */
  use_build_server?: boolean | null;
  /** The watch paths. */
  watch_paths?: string;
}

/** How to set redirect with Traefik / Caddy. www<->non-www. */
export enum CreatePrivateDeployKeyApplicationRedirectEnum {
  Www = "www",
  NonWww = "non-www",
  Both = "both",
}

/** @example "application" */
export enum CreatePrivateDeployKeyApplicationResourceTypeEnum {
  Application = "application",
  Service = "service",
  Instance = "instance",
}

/** The static image. */
export enum CreatePrivateDeployKeyApplicationStaticImageEnum {
  NginxAlpine = "nginx:alpine",
}

/** The build pack type. */
export enum CreatePrivateGithubAppApplicationBuildPackEnum {
  Nixpacks = "nixpacks",
  Static = "static",
  Dockerfile = "dockerfile",
  Dockercompose = "dockercompose",
}

export interface CreatePrivateGithubAppApplicationData {
  uuid?: string;
}

export type CreatePrivateGithubAppApplicationError = {
  conflicts?: {
    /** @example "example.com" */
    domain?: string;
    /** @example "Domain example.com is already in use by application 'My Application'" */
    message?: string;
    /** @example "My Application" */
    resource_name?: string;
    /** @example "application" */
    resource_type?: CreatePrivateGithubAppApplicationResourceTypeEnum;
    /** @example "abc123-def456" */
    resource_uuid?: string | null;
  }[];
  /** @example "Domain conflicts detected. Use force_domain_override=true to proceed." */
  message?: string;
  /** @example "Using the same domain for multiple resources can cause routing conflicts and unpredictable behavior." */
  warning?: string;
};

/** Application object that needs to be created. */
export interface CreatePrivateGithubAppApplicationPayload {
  /**
   * If true and domains is empty, auto-generate a domain using the server's wildcard domain or sslip.io fallback. Default: true.
   * @default true
   */
  autogenerate_domain?: boolean;
  /** The base directory for all commands. */
  base_directory?: string;
  /** The build command. */
  build_command?: string;
  /** The build pack type. */
  build_pack: CreatePrivateGithubAppApplicationBuildPackEnum;
  /** The flag to connect the service to the predefined Docker network. */
  connect_to_docker_network?: boolean;
  /** Custom docker run options. */
  custom_docker_run_options?: string;
  /** Custom labels. */
  custom_labels?: string;
  /** The application description. */
  description?: string;
  /** The destination UUID. */
  destination_uuid?: string;
  /** The Docker Compose custom build command. */
  docker_compose_custom_build_command?: string;
  /** The Docker Compose custom start command. */
  docker_compose_custom_start_command?: string;
  /** Array of URLs to be applied to containers of a dockercompose application. */
  docker_compose_domains?: {
    /** Comma-separated list of URLs (e.g. "http://app.coolify.io,https://app2.coolify.io") */
    domain?: string;
    /** The service name as defined in docker-compose. */
    name?: string;
  }[];
  /** The Docker Compose location. */
  docker_compose_location?: string;
  /** The docker registry image name. */
  docker_registry_image_name?: string;
  /** The docker registry image tag. */
  docker_registry_image_tag?: string;
  /** The Dockerfile content. */
  dockerfile?: string;
  /** The Dockerfile location in the repository */
  dockerfile_location?: string;
  /** The application URLs in a comma-separated list. */
  domains?: string;
  /** The environment name. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** The environment UUID. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Force domain usage even if conflicts are detected. Default is false. */
  force_domain_override?: boolean;
  /** The git branch. */
  git_branch: string;
  /** The git commit SHA. */
  git_commit_sha?: string;
  /** The git repository URL. */
  git_repository: string;
  /** The Github App UUID. */
  github_app_uuid: string;
  /** Health check enabled. */
  health_check_enabled?: boolean;
  /** Health check host. */
  health_check_host?: string | null;
  /** Health check interval in seconds. */
  health_check_interval?: number;
  /** Health check method. */
  health_check_method?: string;
  /** Health check path. */
  health_check_path?: string;
  /** Health check port. */
  health_check_port?: string | null;
  /** Health check response text. */
  health_check_response_text?: string | null;
  /** Health check retries count. */
  health_check_retries?: number;
  /** Health check return code. */
  health_check_return_code?: number;
  /** Health check scheme. */
  health_check_scheme?: string;
  /** Health check start period in seconds. */
  health_check_start_period?: number;
  /** Health check timeout in seconds. */
  health_check_timeout?: number;
  /** Password for HTTP Basic Authentication */
  http_basic_auth_password?: string | null;
  /** Username for HTTP Basic Authentication */
  http_basic_auth_username?: string | null;
  /** The install command. */
  install_command?: string;
  /** The flag to indicate if the application should be deployed instantly. */
  instant_deploy?: boolean;
  /** The flag to indicate if auto-deploy is enabled on git push. Defaults to true. */
  is_auto_deploy_enabled?: boolean;
  /**
   * Escape special characters in labels. By default, $ (and other chars) is escaped. So if you write $ in the labels, it will be saved as $$. If you want to use env variables inside the labels, turn this off.
   * @default true
   */
  is_container_label_escape_enabled?: boolean;
  /** The flag to indicate if HTTPS is forced. Defaults to true. */
  is_force_https_enabled?: boolean;
  /** HTTP Basic Authentication enabled. */
  is_http_basic_auth_enabled?: boolean;
  /** The flag to indicate if the application is a single-page application (SPA). Only relevant when is_static is true. */
  is_spa?: boolean;
  /** The flag to indicate if the application is static. */
  is_static?: boolean;
  /** CPU shares. */
  limits_cpu_shares?: number;
  /** CPU limit. */
  limits_cpus?: string;
  /** CPU set. */
  limits_cpuset?: string | null;
  /** Memory limit. */
  limits_memory?: string;
  /** Memory reservation. */
  limits_memory_reservation?: string;
  /** Memory swap limit. */
  limits_memory_swap?: string;
  /** Memory swappiness. */
  limits_memory_swappiness?: number;
  /** Manual webhook secret for Bitbucket. */
  manual_webhook_secret_bitbucket?: string;
  /** Manual webhook secret for Gitea. */
  manual_webhook_secret_gitea?: string;
  /** Manual webhook secret for Github. */
  manual_webhook_secret_github?: string;
  /** Manual webhook secret for Gitlab. */
  manual_webhook_secret_gitlab?: string;
  /** The application name. */
  name?: string;
  /** The ports to expose. */
  ports_exposes: string;
  /** The ports mappings. */
  ports_mappings?: string;
  /** Post deployment command. */
  post_deployment_command?: string;
  /** Post deployment command container. */
  post_deployment_command_container?: string;
  /** Pre deployment command. */
  pre_deployment_command?: string;
  /** Pre deployment command container. */
  pre_deployment_command_container?: string;
  /** The project UUID. */
  project_uuid: string;
  /** The publish directory. */
  publish_directory?: string;
  /** How to set redirect with Traefik / Caddy. www<->non-www. */
  redirect?: CreatePrivateGithubAppApplicationRedirectEnum;
  /** The server UUID. */
  server_uuid: string;
  /** The start command. */
  start_command?: string;
  /** The static image. */
  static_image?: CreatePrivateGithubAppApplicationStaticImageEnum;
  /** Use build server. */
  use_build_server?: boolean | null;
  /** The watch paths. */
  watch_paths?: string;
}

/** How to set redirect with Traefik / Caddy. www<->non-www. */
export enum CreatePrivateGithubAppApplicationRedirectEnum {
  Www = "www",
  NonWww = "non-www",
  Both = "both",
}

/** @example "application" */
export enum CreatePrivateGithubAppApplicationResourceTypeEnum {
  Application = "application",
  Service = "service",
  Instance = "instance",
}

/** The static image. */
export enum CreatePrivateGithubAppApplicationStaticImageEnum {
  NginxAlpine = "nginx:alpine",
}

export interface CreatePrivateKeyData {
  uuid?: string;
}

export interface CreatePrivateKeyPayload {
  description?: string;
  name?: string;
  private_key: string;
}

export interface CreateProjectData {
  /**
   * The UUID of the project.
   * @example "og888os"
   */
  uuid?: string;
}

/** Project created. */
export interface CreateProjectPayload {
  /** The description of the project. */
  description?: string;
  /** The name of the project. */
  name?: string;
}

/** The build pack type. */
export enum CreatePublicApplicationBuildPackEnum {
  Nixpacks = "nixpacks",
  Static = "static",
  Dockerfile = "dockerfile",
  Dockercompose = "dockercompose",
}

export interface CreatePublicApplicationData {
  uuid?: string;
}

export type CreatePublicApplicationError = {
  conflicts?: {
    /** @example "example.com" */
    domain?: string;
    /** @example "Domain example.com is already in use by application 'My Application'" */
    message?: string;
    /** @example "My Application" */
    resource_name?: string;
    /** @example "application" */
    resource_type?: CreatePublicApplicationResourceTypeEnum;
    /** @example "abc123-def456" */
    resource_uuid?: string | null;
  }[];
  /** @example "Domain conflicts detected. Use force_domain_override=true to proceed." */
  message?: string;
  /** @example "Using the same domain for multiple resources can cause routing conflicts and unpredictable behavior." */
  warning?: string;
};

/** Application object that needs to be created. */
export interface CreatePublicApplicationPayload {
  /**
   * If true and domains is empty, auto-generate a domain using the server's wildcard domain or sslip.io fallback. Default: true.
   * @default true
   */
  autogenerate_domain?: boolean;
  /** The base directory for all commands. */
  base_directory?: string;
  /** The build command. */
  build_command?: string;
  /** The build pack type. */
  build_pack: CreatePublicApplicationBuildPackEnum;
  /** The flag to connect the service to the predefined Docker network. */
  connect_to_docker_network?: boolean;
  /** Custom docker run options. */
  custom_docker_run_options?: string;
  /** Custom labels. */
  custom_labels?: string;
  /** The application description. */
  description?: string;
  /** The destination UUID. */
  destination_uuid?: string;
  /** The Docker Compose custom build command. */
  docker_compose_custom_build_command?: string;
  /** The Docker Compose custom start command. */
  docker_compose_custom_start_command?: string;
  /** Array of URLs to be applied to containers of a dockercompose application. */
  docker_compose_domains?: {
    /** Comma-separated list of URLs (e.g. "http://app.coolify.io,https://app2.coolify.io") */
    domain?: string;
    /** The service name as defined in docker-compose. */
    name?: string;
  }[];
  /** The Docker Compose location. */
  docker_compose_location?: string;
  /** The docker registry image name. */
  docker_registry_image_name?: string;
  /** The docker registry image tag. */
  docker_registry_image_tag?: string;
  /** The Dockerfile content. */
  dockerfile?: string;
  /** The Dockerfile location in the repository. */
  dockerfile_location?: string;
  /** The application URLs in a comma-separated list. */
  domains?: string;
  /** The environment name. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** The environment UUID. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /** Force domain usage even if conflicts are detected. Default is false. */
  force_domain_override?: boolean;
  /** The git branch. */
  git_branch: string;
  /** The git commit SHA. */
  git_commit_sha?: string;
  /** The git repository URL. */
  git_repository: string;
  /** Health check enabled. */
  health_check_enabled?: boolean;
  /** Health check host. */
  health_check_host?: string | null;
  /** Health check interval in seconds. */
  health_check_interval?: number;
  /** Health check method. */
  health_check_method?: string;
  /** Health check path. */
  health_check_path?: string;
  /** Health check port. */
  health_check_port?: string | null;
  /** Health check response text. */
  health_check_response_text?: string | null;
  /** Health check retries count. */
  health_check_retries?: number;
  /** Health check return code. */
  health_check_return_code?: number;
  /** Health check scheme. */
  health_check_scheme?: string;
  /** Health check start period in seconds. */
  health_check_start_period?: number;
  /** Health check timeout in seconds. */
  health_check_timeout?: number;
  /** Password for HTTP Basic Authentication */
  http_basic_auth_password?: string | null;
  /** Username for HTTP Basic Authentication */
  http_basic_auth_username?: string | null;
  /** The install command. */
  install_command?: string;
  /** The flag to indicate if the application should be deployed instantly. */
  instant_deploy?: boolean;
  /** The flag to indicate if auto-deploy is enabled on git push. Defaults to true. */
  is_auto_deploy_enabled?: boolean;
  /**
   * Escape special characters in labels. By default, $ (and other chars) is escaped. So if you write $ in the labels, it will be saved as $$. If you want to use env variables inside the labels, turn this off.
   * @default true
   */
  is_container_label_escape_enabled?: boolean;
  /** The flag to indicate if HTTPS is forced. Defaults to true. */
  is_force_https_enabled?: boolean;
  /** HTTP Basic Authentication enabled. */
  is_http_basic_auth_enabled?: boolean;
  /** The flag to indicate if the application is a single-page application (SPA). Only relevant when is_static is true. */
  is_spa?: boolean;
  /** The flag to indicate if the application is static. */
  is_static?: boolean;
  /** CPU shares. */
  limits_cpu_shares?: number;
  /** CPU limit. */
  limits_cpus?: string;
  /** CPU set. */
  limits_cpuset?: string | null;
  /** Memory limit. */
  limits_memory?: string;
  /** Memory reservation. */
  limits_memory_reservation?: string;
  /** Memory swap limit. */
  limits_memory_swap?: string;
  /** Memory swappiness. */
  limits_memory_swappiness?: number;
  /** Manual webhook secret for Bitbucket. */
  manual_webhook_secret_bitbucket?: string;
  /** Manual webhook secret for Gitea. */
  manual_webhook_secret_gitea?: string;
  /** Manual webhook secret for Github. */
  manual_webhook_secret_github?: string;
  /** Manual webhook secret for Gitlab. */
  manual_webhook_secret_gitlab?: string;
  /** The application name. */
  name?: string;
  /** The ports to expose. */
  ports_exposes: string;
  /** The ports mappings. */
  ports_mappings?: string;
  /** Post deployment command. */
  post_deployment_command?: string;
  /** Post deployment command container. */
  post_deployment_command_container?: string;
  /** Pre deployment command. */
  pre_deployment_command?: string;
  /** Pre deployment command container. */
  pre_deployment_command_container?: string;
  /** The project UUID. */
  project_uuid: string;
  /** The publish directory. */
  publish_directory?: string;
  /** How to set redirect with Traefik / Caddy. www<->non-www. */
  redirect?: CreatePublicApplicationRedirectEnum;
  /** The server UUID. */
  server_uuid: string;
  /** The start command. */
  start_command?: string;
  /** The static image. */
  static_image?: CreatePublicApplicationStaticImageEnum;
  /** Use build server. */
  use_build_server?: boolean | null;
  /** The watch paths. */
  watch_paths?: string;
}

/** How to set redirect with Traefik / Caddy. www<->non-www. */
export enum CreatePublicApplicationRedirectEnum {
  Www = "www",
  NonWww = "non-www",
  Both = "both",
}

/** @example "application" */
export enum CreatePublicApplicationResourceTypeEnum {
  Application = "application",
  Service = "service",
  Instance = "instance",
}

/** The static image. */
export enum CreatePublicApplicationStaticImageEnum {
  NginxAlpine = "nginx:alpine",
}

export type CreateScheduledTaskByApplicationUuidData = ScheduledTask;

export interface CreateScheduledTaskByApplicationUuidParams {
  /** UUID of the application. */
  uuid: string;
}

/** Scheduled task data */
export interface CreateScheduledTaskByApplicationUuidPayload {
  /** The command to execute. */
  command: string;
  /** The container where the command should be executed. */
  container?: string | null;
  /**
   * The flag to indicate if the scheduled task is enabled.
   * @default true
   */
  enabled?: boolean;
  /** The frequency of the scheduled task. */
  frequency: string;
  /** The name of the scheduled task. */
  name: string;
  /**
   * The timeout of the scheduled task in seconds.
   * @default 300
   */
  timeout?: number;
}

export type CreateScheduledTaskByServiceUuidData = ScheduledTask;

export interface CreateScheduledTaskByServiceUuidParams {
  /** UUID of the service. */
  uuid: string;
}

/** Scheduled task data */
export interface CreateScheduledTaskByServiceUuidPayload {
  /** The command to execute. */
  command: string;
  /** The container where the command should be executed. */
  container?: string | null;
  /**
   * The flag to indicate if the scheduled task is enabled.
   * @default true
   */
  enabled?: boolean;
  /** The frequency of the scheduled task. */
  frequency: string;
  /** The name of the scheduled task. */
  name: string;
  /**
   * The timeout of the scheduled task in seconds.
   * @default 300
   */
  timeout?: number;
}

export interface CreateServerData {
  /**
   * The UUID of the server.
   * @example "og888os"
   */
  uuid?: string;
}

/** Server created. */
export interface CreateServerPayload {
  /**
   * The description of the server.
   * @example "My Server Description"
   */
  description?: string;
  /**
   * Instant validate.
   * @example false
   */
  instant_validate?: boolean;
  /**
   * The IP of the server.
   * @example "127.0.0.1"
   */
  ip?: string;
  /**
   * Is build server.
   * @example false
   */
  is_build_server?: boolean;
  /**
   * The name of the server.
   * @example "My Server"
   */
  name?: string;
  /**
   * The port of the server.
   * @example 22
   */
  port?: number;
  /**
   * The UUID of the private key.
   * @example "og888os"
   */
  private_key_uuid?: string;
  /**
   * The proxy type.
   * @example "traefik"
   */
  proxy_type?: CreateServerProxyTypeEnum;
  /**
   * The user of the server.
   * @example "root"
   */
  user?: string;
}

/**
 * The proxy type.
 * @example "traefik"
 */
export enum CreateServerProxyTypeEnum {
  Traefik = "traefik",
  Caddy = "caddy",
  None = "none",
}

export interface CreateServiceData {
  /** Service domains. */
  domains?: string[];
  /** Service UUID. */
  uuid?: string;
}

export type CreateServiceError = {
  conflicts?: {
    /** @example "example.com" */
    domain?: string;
    /** @example "Domain example.com is already in use by application 'My Application'" */
    message?: string;
    /** @example "My Application" */
    resource_name?: string;
    /** @example "application" */
    resource_type?: CreateServiceResourceTypeEnum;
    /** @example "abc123-def456" */
    resource_uuid?: string | null;
  }[];
  /** @example "Domain conflicts detected. Use force_domain_override=true to proceed." */
  message?: string;
  /** @example "Using the same domain for multiple resources can cause routing conflicts and unpredictable behavior." */
  warning?: string;
};

export interface CreateServicePayload {
  /** Description of the service. */
  description?: string | null;
  /** Destination UUID. Required if server has multiple destinations. */
  destination_uuid?: string;
  /** The base64 encoded Docker Compose content. */
  docker_compose_raw?: string;
  /** Environment name. You need to provide at least one of environment_name or environment_uuid. */
  environment_name: string;
  /** Environment UUID. You need to provide at least one of environment_name or environment_uuid. */
  environment_uuid: string;
  /**
   * Force domain override even if conflicts are detected.
   * @default false
   */
  force_domain_override?: boolean;
  /**
   * Start the service immediately after creation.
   * @default false
   */
  instant_deploy?: boolean;
  /**
   * Name of the service.
   * @maxLength 255
   */
  name?: string;
  /** Project UUID. */
  project_uuid: string;
  /** Server UUID. */
  server_uuid: string;
  /** The one-click service type (e.g. "actualbudget", "calibre-web", "gitea-with-mysql" ...) */
  type?: string;
  /** Array of URLs to be applied to containers of a service. */
  urls?: {
    /** The service name as defined in docker-compose. */
    name?: string;
    /** Comma-separated list of URLs (e.g. "http://app.coolify.io,https://app2.coolify.io"). */
    url?: string;
  }[];
}

/** @example "application" */
export enum CreateServiceResourceTypeEnum {
  Application = "application",
  Service = "service",
  Instance = "instance",
}

export interface DeleteApplicationByUuidData {
  /** @example "Application deleted." */
  message?: string;
}

export interface DeleteApplicationByUuidParams {
  /**
   * Delete configurations.
   * @default true
   */
  delete_configurations?: boolean;
  /**
   * Delete connected networks.
   * @default true
   */
  delete_connected_networks?: boolean;
  /**
   * Delete volumes.
   * @default true
   */
  delete_volumes?: boolean;
  /**
   * Run docker cleanup.
   * @default true
   */
  docker_cleanup?: boolean;
  /** UUID of the application. */
  uuid: string;
}

export interface DeleteBackupConfigurationByUuidData {
  /** @example "Backup configuration and all executions deleted." */
  message?: string;
}

export type DeleteBackupConfigurationByUuidError = {
  /** @example "Backup configuration not found." */
  message?: string;
};

export interface DeleteBackupConfigurationByUuidParams {
  /**
   * Whether to delete all backup files from S3
   * @default false
   */
  delete_s3?: boolean;
  /** UUID of the backup configuration to delete */
  scheduledBackupUuid: string;
  /** UUID of the database */
  uuid: string;
}

export interface DeleteBackupExecutionByUuidData {
  /** @example "Backup execution deleted." */
  message?: string;
}

export type DeleteBackupExecutionByUuidError = {
  /** @example "Backup execution not found." */
  message?: string;
};

export interface DeleteBackupExecutionByUuidParams {
  /**
   * Whether to delete the backup from S3
   * @default false
   */
  delete_s3?: boolean;
  /** UUID of the backup execution to delete */
  executionUuid: string;
  /** UUID of the backup configuration */
  scheduledBackupUuid: string;
  /** UUID of the database */
  uuid: string;
}

export interface DeleteCloudTokenByUuidData {
  /** @example "Cloud provider token deleted." */
  message?: string;
}

export interface DeleteCloudTokenByUuidParams {
  /** UUID of the cloud provider token. */
  uuid: string;
}

export interface DeleteDatabaseByUuidData {
  /** @example "Database deleted." */
  message?: string;
}

export interface DeleteDatabaseByUuidParams {
  /**
   * Delete configurations.
   * @default true
   */
  delete_configurations?: boolean;
  /**
   * Delete connected networks.
   * @default true
   */
  delete_connected_networks?: boolean;
  /**
   * Delete volumes.
   * @default true
   */
  delete_volumes?: boolean;
  /**
   * Run docker cleanup.
   * @default true
   */
  docker_cleanup?: boolean;
  /** UUID of the database. */
  uuid: string;
}

export interface DeleteEnvByApplicationUuidData {
  /** @example "Environment variable deleted." */
  message?: string;
}

export interface DeleteEnvByApplicationUuidParams {
  /** UUID of the environment variable. */
  envUuid: string;
  /** UUID of the application. */
  uuid: string;
}

export interface DeleteEnvByServiceUuidData {
  /** @example "Environment variable deleted." */
  message?: string;
}

export interface DeleteEnvByServiceUuidParams {
  /** UUID of the environment variable. */
  envUuid: string;
  /** UUID of the service. */
  uuid: string;
}

export interface DeleteEnvironmentData {
  /** @example "Environment deleted." */
  message?: string;
}

export interface DeleteEnvironmentParams {
  /** Environment name or UUID */
  environmentNameOrUuid: string;
  /** Project UUID */
  uuid: string;
}

export interface DeleteGithubAppData {
  /** @example "GitHub app deleted successfully" */
  message?: string;
}

export type DeleteGithubAppError = {
  /** @example "This GitHub app is being used by 5 application(s). Please delete all applications first." */
  message?: string;
};

export interface DeleteGithubAppParams {
  /** GitHub App ID */
  githubAppId: number;
}

export interface DeletePrivateKeyByUuidData {
  /** @example "Private Key deleted." */
  message?: string;
}

export type DeletePrivateKeyByUuidError = {
  /** @example "Private Key is in use and cannot be deleted." */
  message?: string;
};

export interface DeletePrivateKeyByUuidParams {
  /** Private Key UUID */
  uuid: string;
}

export interface DeleteProjectByUuidData {
  /** @example "Project deleted." */
  message?: string;
}

export interface DeleteProjectByUuidParams {
  /** UUID of the application. */
  uuid: string;
}

export interface DeleteScheduledTaskByApplicationUuidData {
  /** @example "Scheduled task deleted." */
  message?: string;
}

export interface DeleteScheduledTaskByApplicationUuidParams {
  /** UUID of the scheduled task. */
  taskUuid: string;
  /** UUID of the application. */
  uuid: string;
}

export interface DeleteScheduledTaskByServiceUuidData {
  /** @example "Scheduled task deleted." */
  message?: string;
}

export interface DeleteScheduledTaskByServiceUuidParams {
  /** UUID of the scheduled task. */
  taskUuid: string;
  /** UUID of the service. */
  uuid: string;
}

export interface DeleteServerByUuidData {
  /** @example "Server deleted." */
  message?: string;
}

export interface DeleteServerByUuidParams {
  /** UUID of the server. */
  uuid: string;
}

export interface DeleteServiceByUuidData {
  /** @example "Service deletion request queued." */
  message?: string;
}

export interface DeleteServiceByUuidParams {
  /**
   * Delete configurations.
   * @default true
   */
  delete_configurations?: boolean;
  /**
   * Delete connected networks.
   * @default true
   */
  delete_connected_networks?: boolean;
  /**
   * Delete volumes.
   * @default true
   */
  delete_volumes?: boolean;
  /**
   * Run docker cleanup.
   * @default true
   */
  docker_cleanup?: boolean;
  /** Service UUID */
  uuid: string;
}

export interface DeployByTagOrUuidData {
  deployments?: {
    deployment_uuid?: string;
    message?: string;
    resource_uuid?: string;
  }[];
}

export interface DeployByTagOrUuidParams {
  /** Force rebuild (without cache) */
  force?: boolean;
  /** Pull Request Id for deploying specific PR builds. Cannot be used with tag parameter. */
  pr?: number;
  /** Tag name(s). Comma separated list is also accepted. */
  tag?: string;
  /** Resource UUID(s). Comma separated list is also accepted. */
  uuid?: string;
}

export interface DisableApiData {
  /** @example "API disabled." */
  message?: string;
}

export type DisableApiError = {
  /** @example "You are not allowed to disable the API." */
  message?: string;
};

export interface EnableApiData {
  /** @example "API enabled." */
  message?: string;
}

export type EnableApiError = {
  /** @example "You are not allowed to enable the API." */
  message?: string;
};

/** Environment model */
export interface Environment {
  created_at?: string;
  description?: string;
  id?: number;
  name?: string;
  project_id?: number;
  updated_at?: string;
}

/** Environment Variable model */
export interface EnvironmentVariable {
  comment?: string | null;
  created_at?: string;
  id?: number;
  is_buildtime?: boolean;
  is_literal?: boolean;
  is_multiline?: boolean;
  is_preview?: boolean;
  is_runtime?: boolean;
  is_shared?: boolean;
  is_shown_once?: boolean;
  key?: string;
  real_value?: string;
  resourceable_id?: number;
  resourceable_type?: string;
  updated_at?: string;
  uuid?: string;
  value?: string;
  version?: string;
}

export type GetApplicationByUuidData = Application;

export interface GetApplicationByUuidParams {
  /** UUID of the application. */
  uuid: string;
}

export interface GetApplicationLogsByUuidData {
  logs?: string;
}

export interface GetApplicationLogsByUuidParams {
  /**
   * Number of lines to show from the end of the logs.
   * @format int32
   * @default 100
   */
  lines?: number;
  /** UUID of the application. */
  uuid: string;
}

export interface GetCloudTokenByUuidData {
  created_at?: string;
  name?: string;
  provider?: string;
  servers_count?: number;
  team_id?: number;
  updated_at?: string;
  uuid?: string;
}

export interface GetCloudTokenByUuidParams {
  /** Token UUID */
  uuid: string;
}

export type GetCurrentTeamData = Team;

export type GetCurrentTeamMembersData = User[];

export type GetDatabaseBackupsByUuidData = string;

export interface GetDatabaseBackupsByUuidParams {
  /** UUID of the database. */
  uuid: string;
}

export type GetDatabaseByUuidData = string;

export interface GetDatabaseByUuidParams {
  /** UUID of the database. */
  uuid: string;
}

export type GetDeploymentByUuidData = ApplicationDeploymentQueue;

export interface GetDeploymentByUuidParams {
  /** Deployment UUID */
  uuid: string;
}

export type GetDomainsByServerUuidData = {
  domains?: string[];
  ip?: string;
}[];

export interface GetDomainsByServerUuidParams {
  /** Server's UUID */
  uuid: string;
}

export type GetEnvironmentByNameOrUuidData = Environment;

export interface GetEnvironmentByNameOrUuidParams {
  /** Environment name or UUID */
  environmentNameOrUuid: string;
  /** Project UUID */
  uuid: string;
}

export type GetEnvironmentsData = Environment[];

export interface GetEnvironmentsParams {
  /** Project UUID */
  uuid: string;
}

export type GetHetznerImagesData = {
  architecture?: string;
  description?: string;
  id?: number;
  name?: string;
  os_flavor?: string;
  os_version?: string;
  type?: string;
}[];

export interface GetHetznerImagesParams {
  /**
   * Deprecated: Use cloud_provider_token_uuid instead. Cloud provider token UUID.
   * @deprecated
   */
  cloud_provider_token_id?: string;
  /** Cloud provider token UUID. Required if cloud_provider_token_id is not provided. */
  cloud_provider_token_uuid?: string;
}

export type GetHetznerLocationsData = {
  city?: string;
  country?: string;
  description?: string;
  id?: number;
  latitude?: number;
  longitude?: number;
  name?: string;
}[];

export interface GetHetznerLocationsParams {
  /**
   * Deprecated: Use cloud_provider_token_uuid instead. Cloud provider token UUID.
   * @deprecated
   */
  cloud_provider_token_id?: string;
  /** Cloud provider token UUID. Required if cloud_provider_token_id is not provided. */
  cloud_provider_token_uuid?: string;
}

export type GetHetznerServerTypesData = {
  cores?: number;
  description?: string;
  disk?: number;
  id?: number;
  memory?: number;
  name?: string;
  prices?: {
    /** Datacenter location name */
    location?: string;
    price_hourly?: {
      gross?: string;
      net?: string;
    };
    price_monthly?: {
      gross?: string;
      net?: string;
    };
  }[];
}[];

export interface GetHetznerServerTypesParams {
  /**
   * Deprecated: Use cloud_provider_token_uuid instead. Cloud provider token UUID.
   * @deprecated
   */
  cloud_provider_token_id?: string;
  /** Cloud provider token UUID. Required if cloud_provider_token_id is not provided. */
  cloud_provider_token_uuid?: string;
}

export type GetHetznerSshKeysData = {
  fingerprint?: string;
  id?: number;
  name?: string;
  public_key?: string;
}[];

export interface GetHetznerSshKeysParams {
  /**
   * Deprecated: Use cloud_provider_token_uuid instead. Cloud provider token UUID.
   * @deprecated
   */
  cloud_provider_token_id?: string;
  /** Cloud provider token UUID. Required if cloud_provider_token_id is not provided. */
  cloud_provider_token_uuid?: string;
}

export type GetMembersByTeamIdData = User[];

export interface GetMembersByTeamIdParams {
  /** Team ID */
  id: number;
}

export type GetPrivateKeyByUuidData = PrivateKey;

export interface GetPrivateKeyByUuidParams {
  /** Private Key UUID */
  uuid: string;
}

export type GetProjectByUuidData = Project;

export interface GetProjectByUuidParams {
  /** Project UUID */
  uuid: string;
}

export type GetResourcesByServerUuidData = {
  created_at?: string;
  id?: number;
  name?: string;
  status?: string;
  type?: string;
  updated_at?: string;
  uuid?: string;
}[];

export interface GetResourcesByServerUuidParams {
  /** Server's UUID */
  uuid: string;
}

export type GetServerByUuidData = Server;

export interface GetServerByUuidParams {
  /** Server's UUID */
  uuid: string;
}

export type GetServiceByUuidData = Service;

export interface GetServiceByUuidParams {
  /** Service UUID */
  uuid: string;
}

export type GetTeamByIdData = Team;

export interface GetTeamByIdParams {
  /** Team ID */
  id: number;
}

export type HealthcheckData = string;

export type ListApplicationsData = Application[];

export interface ListApplicationsParams {
  /** Filter applications by tag name. */
  tag?: string;
}

export interface ListBackupExecutionsData {
  executions?: {
    created_at?: string;
    filename?: string;
    message?: string;
    size?: number;
    status?: string;
    uuid?: string;
  }[];
}

export interface ListBackupExecutionsParams {
  /** UUID of the backup configuration */
  scheduledBackupUuid: string;
  /** UUID of the database */
  uuid: string;
}

export type ListCloudTokensData = {
  created_at?: string;
  name?: string;
  provider?: ListCloudTokensProviderEnum;
  servers_count?: number;
  team_id?: number;
  updated_at?: string;
  uuid?: string;
}[];

export enum ListCloudTokensProviderEnum {
  Hetzner = "hetzner",
  Digitalocean = "digitalocean",
}

export type ListDatabasesData = string;

export type ListDeploymentsByAppUuidData = Application[];

export interface ListDeploymentsByAppUuidParams {
  /**
   * Number of records to skip.
   * @min 0
   * @default 0
   */
  skip?: number;
  /**
   * Number of records to take.
   * @min 1
   * @default 10
   */
  take?: number;
  /** UUID of the application. */
  uuid: string;
}

export type ListDeploymentsData = ApplicationDeploymentQueue[];

export type ListEnvsByApplicationUuidData = EnvironmentVariable[];

export interface ListEnvsByApplicationUuidParams {
  /** UUID of the application. */
  uuid: string;
}

export type ListEnvsByServiceUuidData = EnvironmentVariable[];

export interface ListEnvsByServiceUuidParams {
  /** UUID of the service. */
  uuid: string;
}

export type ListGithubAppsData = {
  api_url?: string;
  app_id?: number;
  client_id?: string;
  custom_port?: number;
  custom_user?: string;
  html_url?: string;
  id?: number;
  installation_id?: number;
  is_public?: boolean;
  is_system_wide?: boolean;
  name?: string;
  organization?: string | null;
  private_key_id?: number;
  team_id?: number;
  type?: string;
  uuid?: string;
}[];

export type ListPrivateKeysData = PrivateKey[];

export type ListProjectsData = Project[];

export type ListResourcesData = string;

export type ListScheduledTaskExecutionsByApplicationUuidData =
  ScheduledTaskExecution[];

export interface ListScheduledTaskExecutionsByApplicationUuidParams {
  /** UUID of the scheduled task. */
  taskUuid: string;
  /** UUID of the application. */
  uuid: string;
}

export type ListScheduledTaskExecutionsByServiceUuidData =
  ScheduledTaskExecution[];

export interface ListScheduledTaskExecutionsByServiceUuidParams {
  /** UUID of the scheduled task. */
  taskUuid: string;
  /** UUID of the service. */
  uuid: string;
}

export type ListScheduledTasksByApplicationUuidData = ScheduledTask[];

export interface ListScheduledTasksByApplicationUuidParams {
  /** UUID of the application. */
  uuid: string;
}

export type ListScheduledTasksByServiceUuidData = ScheduledTask[];

export interface ListScheduledTasksByServiceUuidParams {
  /** UUID of the service. */
  uuid: string;
}

export type ListServersData = Server[];

export type ListServicesData = Service[];

export type ListTeamsData = Team[];

export interface LoadBranchesData {
  branches?: object[];
}

export interface LoadBranchesParams {
  /** GitHub App ID */
  githubAppId: number;
  /** Repository owner */
  owner: string;
  /** Repository name */
  repo: string;
}

export interface LoadRepositoriesData {
  repositories?: object[];
}

export interface LoadRepositoriesParams {
  /** GitHub App ID */
  githubAppId: number;
}

/** Private Key model */
export interface PrivateKey {
  created_at?: string;
  description?: string;
  /** The fingerprint of the private key. */
  fingerprint?: string;
  id?: number;
  is_git_related?: boolean;
  name?: string;
  /** @format private-key */
  private_key?: string;
  /** The public key of the private key. */
  public_key?: string;
  team_id?: number;
  updated_at?: string;
  uuid?: string;
}

/** Project model */
export interface Project {
  description?: string;
  id?: number;
  name?: string;
  uuid?: string;
}

export interface RestartApplicationByUuidData {
  /**
   * UUID of the deployment.
   * @example "doogksw"
   */
  deployment_uuid?: string;
  /** @example "Restart request queued." */
  message?: string;
}

export interface RestartApplicationByUuidParams {
  /** UUID of the application. */
  uuid: string;
}

export interface RestartDatabaseByUuidData {
  /** @example "Database restaring request queued." */
  message?: string;
}

export interface RestartDatabaseByUuidParams {
  /** UUID of the database. */
  uuid: string;
}

export interface RestartServiceByUuidData {
  /** @example "Service restaring request queued." */
  message?: string;
}

export interface RestartServiceByUuidParams {
  /**
   * Pull latest images.
   * @default false
   */
  latest?: boolean;
  /** UUID of the service. */
  uuid: string;
}

/** Scheduled Task model */
export interface ScheduledTask {
  /** The command to execute. */
  command?: string;
  /** The container where the command should be executed. */
  container?: string | null;
  /**
   * The date and time when the scheduled task was created.
   * @format date-time
   */
  created_at?: string;
  /** The flag to indicate if the scheduled task is enabled. */
  enabled?: boolean;
  /** The frequency of the scheduled task. */
  frequency?: string;
  /** The unique identifier of the scheduled task in the database. */
  id?: number;
  /** The name of the scheduled task. */
  name?: string;
  /** The timeout of the scheduled task in seconds. */
  timeout?: number;
  /**
   * The date and time when the scheduled task was last updated.
   * @format date-time
   */
  updated_at?: string;
  /** The unique identifier of the scheduled task. */
  uuid?: string;
}

/** Scheduled Task Execution model */
export interface ScheduledTaskExecution {
  /**
   * When the record was created.
   * @format date-time
   */
  created_at?: string;
  /** Duration in seconds. */
  duration?: number | null;
  /**
   * When the execution finished.
   * @format date-time
   */
  finished_at?: string | null;
  /** The output message of the execution. */
  message?: string | null;
  /** The number of retries. */
  retry_count?: number;
  /**
   * When the execution started.
   * @format date-time
   */
  started_at?: string | null;
  /** The status of the execution. */
  status?: ScheduledTaskExecutionStatusEnum;
  /**
   * When the record was last updated.
   * @format date-time
   */
  updated_at?: string;
  /** The unique identifier of the execution. */
  uuid?: string;
}

/** The status of the execution. */
export enum ScheduledTaskExecutionStatusEnum {
  Success = "success",
  Failed = "failed",
  Running = "running",
}

/** Server model */
export interface Server {
  /** The server description. */
  description?: string;
  /** The flag to indicate if the high disk usage notification has been sent. */
  high_disk_usage_notification_sent?: boolean;
  /** The server ID. */
  id?: number;
  /** The IP address. */
  ip?: string;
  /** The flag to indicate if the log drain notification has been sent. */
  log_drain_notification_sent?: boolean;
  /** The server name. */
  name?: string;
  /** The port number. */
  port?: number;
  /** The proxy configuration. */
  proxy?: object;
  /** The proxy type. */
  proxy_type?: ServerProxyTypeEnum;
  /** Server Settings model */
  settings?: ServerSetting;
  /** The swarm cluster configuration. */
  swarm_cluster?: string;
  /** The unreachable count for your server. */
  unreachable_count?: number;
  /** The flag to indicate if the unreachable notification has been sent. */
  unreachable_notification_sent?: boolean;
  /** The user. */
  user?: string;
  /** The server UUID. */
  uuid?: string;
  /** The validation logs. */
  validation_logs?: string;
}

/** The proxy type. */
export enum ServerProxyTypeEnum {
  Traefik = "traefik",
  Caddy = "caddy",
  None = "none",
}

/** Server Settings model */
export interface ServerSetting {
  concurrent_builds?: number;
  created_at?: string;
  /** The flag to indicate if the unused networks should be deleted. */
  delete_unused_networks?: boolean;
  /** The flag to indicate if the unused volumes should be deleted. */
  delete_unused_volumes?: boolean;
  deployment_queue_limit?: number;
  docker_cleanup_frequency?: string;
  docker_cleanup_threshold?: number;
  dynamic_timeout?: number;
  force_disabled?: boolean;
  force_server_cleanup?: boolean;
  id?: number;
  is_build_server?: boolean;
  is_cloudflare_tunnel?: boolean;
  is_jump_server?: boolean;
  is_logdrain_axiom_enabled?: boolean;
  is_logdrain_custom_enabled?: boolean;
  is_logdrain_highlight_enabled?: boolean;
  is_logdrain_newrelic_enabled?: boolean;
  is_metrics_enabled?: boolean;
  is_reachable?: boolean;
  is_sentinel_enabled?: boolean;
  is_swarm_manager?: boolean;
  is_swarm_worker?: boolean;
  is_terminal_enabled?: boolean;
  is_usable?: boolean;
  logdrain_axiom_api_key?: string;
  logdrain_axiom_dataset_name?: string;
  logdrain_custom_config?: string;
  logdrain_custom_config_parser?: string;
  logdrain_highlight_project_id?: string;
  logdrain_newrelic_base_uri?: string;
  logdrain_newrelic_license_key?: string;
  sentinel_metrics_history_days?: number;
  sentinel_metrics_refresh_rate_seconds?: number;
  sentinel_token?: string;
  server_id?: number;
  updated_at?: string;
  wildcard_domain?: string;
}

/** Service model */
export interface Service {
  /** The hash of the service configuration. */
  config_hash?: string;
  /** The flag to connect the service to the predefined Docker network. */
  connect_to_docker_network?: boolean;
  /** The date and time when the service was created. */
  created_at?: string;
  /** The date and time when the service was deleted. */
  deleted_at?: string;
  /** The description of the service. */
  description?: string;
  /** The unique identifier of the destination where the service is running. */
  destination_id?: number;
  /** Destination type. */
  destination_type?: string;
  /** The docker-compose.yml file that is parsed and modified by Coolify. */
  docker_compose?: string;
  /** The raw docker-compose.yml file of the service. */
  docker_compose_raw?: string;
  /** The unique identifier of the environment where the service is attached to. */
  environment_id?: number;
  /** The unique identifier of the service. Only used for database identification. */
  id?: number;
  /** The flag to enable the container label escape. */
  is_container_label_escape_enabled?: boolean;
  /** The flag to enable the container label readonly. */
  is_container_label_readonly_enabled?: boolean;
  /** The name of the service. */
  name?: string;
  /** The unique identifier of the server where the service is running. */
  server_id?: number;
  /** The type of the service. */
  service_type?: string;
  /** The date and time when the service was last updated. */
  updated_at?: string;
  /** The unique identifier of the service. */
  uuid?: string;
}

export interface StartApplicationByUuidData {
  /**
   * UUID of the deployment.
   * @example "doogksw"
   */
  deployment_uuid?: string;
  /**
   * Message.
   * @example "Deployment request queued."
   */
  message?: string;
}

export interface StartApplicationByUuidParams {
  /**
   * Force rebuild.
   * @default false
   */
  force?: boolean;
  /**
   * Instant deploy (skip queuing).
   * @default false
   */
  instant_deploy?: boolean;
  /** UUID of the application. */
  uuid: string;
}

export interface StartDatabaseByUuidData {
  /** @example "Database starting request queued." */
  message?: string;
}

export interface StartDatabaseByUuidParams {
  /** UUID of the database. */
  uuid: string;
}

export interface StartServiceByUuidData {
  /** @example "Service starting request queued." */
  message?: string;
}

export interface StartServiceByUuidParams {
  /** UUID of the service. */
  uuid: string;
}

export interface StopApplicationByUuidData {
  /** @example "Application stopping request queued." */
  message?: string;
}

export interface StopApplicationByUuidParams {
  /**
   * Perform docker cleanup (prune networks, volumes, etc.).
   * @default true
   */
  docker_cleanup?: boolean;
  /** UUID of the application. */
  uuid: string;
}

export interface StopDatabaseByUuidData {
  /** @example "Database stopping request queued." */
  message?: string;
}

export interface StopDatabaseByUuidParams {
  /**
   * Perform docker cleanup (prune networks, volumes, etc.).
   * @default true
   */
  docker_cleanup?: boolean;
  /** UUID of the database. */
  uuid: string;
}

export interface StopServiceByUuidData {
  /** @example "Service stopping request queued." */
  message?: string;
}

export interface StopServiceByUuidParams {
  /**
   * Perform docker cleanup (prune networks, volumes, etc.).
   * @default true
   */
  docker_cleanup?: boolean;
  /** UUID of the service. */
  uuid: string;
}

/** Team model */
export interface Team {
  /** The date and time the team was created. */
  created_at?: string;
  /** The custom server limit. */
  custom_server_limit?: string;
  /** The description of the team. */
  description?: string;
  /** The unique identifier of the team. */
  id?: number;
  /** The members of the team. */
  members?: User[];
  /** The name of the team. */
  name?: string;
  /** Whether the team is personal or not. */
  personal_team?: boolean;
  /** Whether to show the boarding screen or not. */
  show_boarding?: boolean;
  /** The date and time the team was last updated. */
  updated_at?: string;
}

/** The build pack type. */
export enum UpdateApplicationByUuidBuildPackEnum {
  Nixpacks = "nixpacks",
  Static = "static",
  Dockerfile = "dockerfile",
  Dockercompose = "dockercompose",
}

export interface UpdateApplicationByUuidData {
  uuid?: string;
}

export type UpdateApplicationByUuidError = {
  conflicts?: {
    /** @example "example.com" */
    domain?: string;
    /** @example "Domain example.com is already in use by application 'My Application'" */
    message?: string;
    /** @example "My Application" */
    resource_name?: string;
    /** @example "application" */
    resource_type?: UpdateApplicationByUuidResourceTypeEnum;
    /** @example "abc123-def456" */
    resource_uuid?: string | null;
  }[];
  /** @example "Domain conflicts detected. Use force_domain_override=true to proceed." */
  message?: string;
  /** @example "Using the same domain for multiple resources can cause routing conflicts and unpredictable behavior." */
  warning?: string;
};

export interface UpdateApplicationByUuidParams {
  /** UUID of the application. */
  uuid: string;
}

/** Application updated. */
export interface UpdateApplicationByUuidPayload {
  /** The base directory for all commands. */
  base_directory?: string;
  /** The build command. */
  build_command?: string;
  /** The build pack type. */
  build_pack?: UpdateApplicationByUuidBuildPackEnum;
  /** The flag to connect the service to the predefined Docker network. */
  connect_to_docker_network?: boolean;
  /** Custom docker run options. */
  custom_docker_run_options?: string;
  /** Custom labels. */
  custom_labels?: string;
  /** The application description. */
  description?: string;
  /** The destination UUID. */
  destination_uuid?: string;
  /** The Docker Compose custom build command. */
  docker_compose_custom_build_command?: string;
  /** The Docker Compose custom start command. */
  docker_compose_custom_start_command?: string;
  /** Array of URLs to be applied to containers of a dockercompose application. */
  docker_compose_domains?: {
    /** Comma-separated list of URLs (e.g. "http://app.coolify.io,https://app2.coolify.io") */
    domain?: string;
    /** The service name as defined in docker-compose. */
    name?: string;
  }[];
  /** The Docker Compose location. */
  docker_compose_location?: string;
  /** The docker registry image name. */
  docker_registry_image_name?: string;
  /** The docker registry image tag. */
  docker_registry_image_tag?: string;
  /** The Dockerfile content. */
  dockerfile?: string;
  /** The Dockerfile location in the repository. */
  dockerfile_location?: string;
  /** The application URLs in a comma-separated list. */
  domains?: string;
  /** The environment name. */
  environment_name?: string;
  /** Force domain usage even if conflicts are detected. Default is false. */
  force_domain_override?: boolean;
  /** The git branch. */
  git_branch?: string;
  /** The git commit SHA. */
  git_commit_sha?: string;
  /** The git repository URL. */
  git_repository?: string;
  /** The Github App UUID. */
  github_app_uuid?: string;
  /** Health check enabled. */
  health_check_enabled?: boolean;
  /** Health check host. */
  health_check_host?: string | null;
  /** Health check interval in seconds. */
  health_check_interval?: number;
  /** Health check method. */
  health_check_method?: string;
  /** Health check path. */
  health_check_path?: string;
  /** Health check port. */
  health_check_port?: string | null;
  /** Health check response text. */
  health_check_response_text?: string | null;
  /** Health check retries count. */
  health_check_retries?: number;
  /** Health check return code. */
  health_check_return_code?: number;
  /** Health check scheme. */
  health_check_scheme?: string;
  /** Health check start period in seconds. */
  health_check_start_period?: number;
  /** Health check timeout in seconds. */
  health_check_timeout?: number;
  /** The install command. */
  install_command?: string;
  /** The flag to indicate if the application should be deployed instantly. */
  instant_deploy?: boolean;
  /** The flag to indicate if auto-deploy is enabled on git push. Defaults to true. */
  is_auto_deploy_enabled?: boolean;
  /**
   * Escape special characters in labels. By default, $ (and other chars) is escaped. So if you write $ in the labels, it will be saved as $$. If you want to use env variables inside the labels, turn this off.
   * @default true
   */
  is_container_label_escape_enabled?: boolean;
  /** The flag to indicate if HTTPS is forced. Defaults to true. */
  is_force_https_enabled?: boolean;
  /** The flag to indicate if the application is a single-page application (SPA). Only relevant when is_static is true. */
  is_spa?: boolean;
  /** The flag to indicate if the application is static. */
  is_static?: boolean;
  /** CPU shares. */
  limits_cpu_shares?: number;
  /** CPU limit. */
  limits_cpus?: string;
  /** CPU set. */
  limits_cpuset?: string | null;
  /** Memory limit. */
  limits_memory?: string;
  /** Memory reservation. */
  limits_memory_reservation?: string;
  /** Memory swap limit. */
  limits_memory_swap?: string;
  /** Memory swappiness. */
  limits_memory_swappiness?: number;
  /** Manual webhook secret for Bitbucket. */
  manual_webhook_secret_bitbucket?: string;
  /** Manual webhook secret for Gitea. */
  manual_webhook_secret_gitea?: string;
  /** Manual webhook secret for Github. */
  manual_webhook_secret_github?: string;
  /** Manual webhook secret for Gitlab. */
  manual_webhook_secret_gitlab?: string;
  /** The application name. */
  name?: string;
  /** The ports to expose. */
  ports_exposes?: string;
  /** The ports mappings. */
  ports_mappings?: string;
  /** Post deployment command. */
  post_deployment_command?: string;
  /** Post deployment command container. */
  post_deployment_command_container?: string;
  /** Pre deployment command. */
  pre_deployment_command?: string;
  /** Pre deployment command container. */
  pre_deployment_command_container?: string;
  /** The project UUID. */
  project_uuid?: string;
  /** The publish directory. */
  publish_directory?: string;
  /** How to set redirect with Traefik / Caddy. www<->non-www. */
  redirect?: UpdateApplicationByUuidRedirectEnum;
  /** The server UUID. */
  server_uuid?: string;
  /** The start command. */
  start_command?: string;
  /** Use build server. */
  use_build_server?: boolean | null;
  /** The watch paths. */
  watch_paths?: string;
}

/** How to set redirect with Traefik / Caddy. www<->non-www. */
export enum UpdateApplicationByUuidRedirectEnum {
  Www = "www",
  NonWww = "non-www",
  Both = "both",
}

/** @example "application" */
export enum UpdateApplicationByUuidResourceTypeEnum {
  Application = "application",
  Service = "service",
  Instance = "instance",
}

export interface UpdateCloudTokenByUuidData {
  uuid?: string;
}

export interface UpdateCloudTokenByUuidParams {
  /** Token UUID */
  uuid: string;
}

/** Cloud provider token updated. */
export interface UpdateCloudTokenByUuidPayload {
  /** The friendly name for the token. */
  name?: string;
}

export type UpdateDatabaseBackupData = any;

export interface UpdateDatabaseBackupParams {
  /** UUID of the backup configuration. */
  scheduledBackupUuid: string;
  /** UUID of the database. */
  uuid: string;
}

/** Database backup configuration data */
export interface UpdateDatabaseBackupPayload {
  /** Retention amount of the backup in s3 */
  database_backup_retention_amount_s3?: number;
  /** Retention days of the backup in s3 */
  database_backup_retention_days_s3?: number;
  /** Max storage of the backup in S3 */
  database_backup_retention_max_storage_s3?: number;
  /** S3 storage UUID */
  s3_storage_uuid?: string;
  /** Whether data is saved in s3 or not */
  save_s3?: boolean;
  /** Whether to take a backup now or not */
  backup_now?: boolean;
  /** Retention amount of the backup locally */
  database_backup_retention_amount_locally?: number;
  /** Retention days of the backup locally */
  database_backup_retention_days_locally?: number;
  /** Max storage of the backup locally */
  database_backup_retention_max_storage_locally?: number;
  /** Comma separated list of databases to backup */
  databases_to_backup?: string;
  /** Whether all databases are dumped or not */
  dump_all?: boolean;
  /** Whether the backup is enabled or not */
  enabled?: boolean;
  /** Frequency of the backup */
  frequency?: string;
}

export type UpdateDatabaseByUuidData = any;

export interface UpdateDatabaseByUuidParams {
  /** UUID of the database. */
  uuid: string;
}

/** Database data */
export interface UpdateDatabaseByUuidPayload {
  /** Clickhouse admin password */
  clickhouse_admin_password?: string;
  /** Clickhouse admin user */
  clickhouse_admin_user?: string;
  /** Description of the database */
  description?: string;
  /** DragonFly password */
  dragonfly_password?: string;
  /** Docker Image of the database */
  image?: string;
  /** Is the database public? */
  is_public?: boolean;
  /** KeyDB conf */
  keydb_conf?: string;
  /** KeyDB password */
  keydb_password?: string;
  /** CPU shares of the database */
  limits_cpu_shares?: number;
  /** CPU limit of the database */
  limits_cpus?: string;
  /** CPU set of the database */
  limits_cpuset?: string;
  /** Memory limit of the database */
  limits_memory?: string;
  /** Memory reservation of the database */
  limits_memory_reservation?: string;
  /** Memory swap limit of the database */
  limits_memory_swap?: string;
  /** Memory swappiness of the database */
  limits_memory_swappiness?: number;
  /** MariaDB conf */
  mariadb_conf?: string;
  /** MariaDB database */
  mariadb_database?: string;
  /** MariaDB password */
  mariadb_password?: string;
  /** MariaDB root password */
  mariadb_root_password?: string;
  /** MariaDB user */
  mariadb_user?: string;
  /** Mongo conf */
  mongo_conf?: string;
  /** Mongo initdb init database */
  mongo_initdb_database?: string;
  /** Mongo initdb root password */
  mongo_initdb_root_password?: string;
  /** Mongo initdb root username */
  mongo_initdb_root_username?: string;
  /** MySQL conf */
  mysql_conf?: string;
  /** MySQL database */
  mysql_database?: string;
  /** MySQL password */
  mysql_password?: string;
  /** MySQL root password */
  mysql_root_password?: string;
  /** MySQL user */
  mysql_user?: string;
  /** Name of the database */
  name?: string;
  /** PostgreSQL conf */
  postgres_conf?: string;
  /** PostgreSQL database */
  postgres_db?: string;
  /** PostgreSQL host auth method */
  postgres_host_auth_method?: string;
  /** PostgreSQL initdb args */
  postgres_initdb_args?: string;
  /** PostgreSQL password */
  postgres_password?: string;
  /** PostgreSQL user */
  postgres_user?: string;
  /** Public port of the database */
  public_port?: number;
  /** Redis conf */
  redis_conf?: string;
  /** Redis password */
  redis_password?: string;
}

export type UpdateEnvByApplicationUuidData = EnvironmentVariable;

export interface UpdateEnvByApplicationUuidParams {
  /** UUID of the application. */
  uuid: string;
}

/** Env updated. */
export interface UpdateEnvByApplicationUuidPayload {
  /** The flag to indicate if the environment variable is a literal, nothing espaced. */
  is_literal?: boolean;
  /** The flag to indicate if the environment variable is multiline. */
  is_multiline?: boolean;
  /** The flag to indicate if the environment variable is used in preview deployments. */
  is_preview?: boolean;
  /** The flag to indicate if the environment variable's value is shown on the UI. */
  is_shown_once?: boolean;
  /** The key of the environment variable. */
  key: string;
  /** The value of the environment variable. */
  value: string;
}

export type UpdateEnvByServiceUuidData = EnvironmentVariable;

export interface UpdateEnvByServiceUuidParams {
  /** UUID of the service. */
  uuid: string;
}

/** Env updated. */
export interface UpdateEnvByServiceUuidPayload {
  /** The flag to indicate if the environment variable is a literal, nothing espaced. */
  is_literal?: boolean;
  /** The flag to indicate if the environment variable is multiline. */
  is_multiline?: boolean;
  /** The flag to indicate if the environment variable is used in preview deployments. */
  is_preview?: boolean;
  /** The flag to indicate if the environment variable's value is shown on the UI. */
  is_shown_once?: boolean;
  /** The key of the environment variable. */
  key: string;
  /** The value of the environment variable. */
  value: string;
}

export type UpdateEnvsByApplicationUuidData = EnvironmentVariable[];

export interface UpdateEnvsByApplicationUuidParams {
  /** UUID of the application. */
  uuid: string;
}

/** Bulk envs updated. */
export interface UpdateEnvsByApplicationUuidPayload {
  data: {
    /** The flag to indicate if the environment variable is a literal, nothing espaced. */
    is_literal?: boolean;
    /** The flag to indicate if the environment variable is multiline. */
    is_multiline?: boolean;
    /** The flag to indicate if the environment variable is used in preview deployments. */
    is_preview?: boolean;
    /** The flag to indicate if the environment variable's value is shown on the UI. */
    is_shown_once?: boolean;
    /** The key of the environment variable. */
    key?: string;
    /** The value of the environment variable. */
    value?: string;
  }[];
}

export type UpdateEnvsByServiceUuidData = EnvironmentVariable[];

export interface UpdateEnvsByServiceUuidParams {
  /** UUID of the service. */
  uuid: string;
}

/** Bulk envs updated. */
export interface UpdateEnvsByServiceUuidPayload {
  data: {
    /** The flag to indicate if the environment variable is a literal, nothing espaced. */
    is_literal?: boolean;
    /** The flag to indicate if the environment variable is multiline. */
    is_multiline?: boolean;
    /** The flag to indicate if the environment variable is used in preview deployments. */
    is_preview?: boolean;
    /** The flag to indicate if the environment variable's value is shown on the UI. */
    is_shown_once?: boolean;
    /** The key of the environment variable. */
    key?: string;
    /** The value of the environment variable. */
    value?: string;
  }[];
}

export interface UpdateGithubAppData {
  /** Updated GitHub app data */
  data?: object;
  /** @example "GitHub app updated successfully" */
  message?: string;
}

export interface UpdateGithubAppParams {
  /** GitHub App ID */
  githubAppId: number;
}

export interface UpdateGithubAppPayload {
  /** GitHub API URL */
  api_url?: string;
  /** GitHub App ID */
  app_id?: number;
  /** GitHub Client ID */
  client_id?: string;
  /** GitHub Client Secret */
  client_secret?: string;
  /** Custom port for SSH */
  custom_port?: number;
  /** Custom user for SSH */
  custom_user?: string;
  /** GitHub HTML URL */
  html_url?: string;
  /** GitHub Installation ID */
  installation_id?: number;
  /** Is system wide (non-cloud instances only) */
  is_system_wide?: boolean;
  /** GitHub App name */
  name?: string;
  /** GitHub organization */
  organization?: string | null;
  /** Private key UUID */
  private_key_uuid?: string;
  /** GitHub Webhook Secret */
  webhook_secret?: string;
}

export interface UpdatePrivateKeyData {
  uuid?: string;
}

export interface UpdatePrivateKeyPayload {
  description?: string;
  name?: string;
  private_key: string;
}

export interface UpdateProjectByUuidData {
  /** @example "Project Description" */
  description?: string;
  /** @example "Project Name" */
  name?: string;
  /** @example "og888os" */
  uuid?: string;
}

export interface UpdateProjectByUuidParams {
  /** UUID of the project. */
  uuid: string;
}

/** Project updated. */
export interface UpdateProjectByUuidPayload {
  /** The description of the project. */
  description?: string;
  /** The name of the project. */
  name?: string;
}

export type UpdateScheduledTaskByApplicationUuidData = ScheduledTask;

export interface UpdateScheduledTaskByApplicationUuidParams {
  /** UUID of the scheduled task. */
  taskUuid: string;
  /** UUID of the application. */
  uuid: string;
}

/** Scheduled task data */
export interface UpdateScheduledTaskByApplicationUuidPayload {
  /** The command to execute. */
  command?: string;
  /** The container where the command should be executed. */
  container?: string | null;
  /**
   * The flag to indicate if the scheduled task is enabled.
   * @default true
   */
  enabled?: boolean;
  /** The frequency of the scheduled task. */
  frequency?: string;
  /** The name of the scheduled task. */
  name?: string;
  /**
   * The timeout of the scheduled task in seconds.
   * @default 300
   */
  timeout?: number;
}

export type UpdateScheduledTaskByServiceUuidData = ScheduledTask;

export interface UpdateScheduledTaskByServiceUuidParams {
  /** UUID of the scheduled task. */
  taskUuid: string;
  /** UUID of the service. */
  uuid: string;
}

/** Scheduled task data */
export interface UpdateScheduledTaskByServiceUuidPayload {
  /** The command to execute. */
  command?: string;
  /** The container where the command should be executed. */
  container?: string | null;
  /**
   * The flag to indicate if the scheduled task is enabled.
   * @default true
   */
  enabled?: boolean;
  /** The frequency of the scheduled task. */
  frequency?: string;
  /** The name of the scheduled task. */
  name?: string;
  /**
   * The timeout of the scheduled task in seconds.
   * @default 300
   */
  timeout?: number;
}

export type UpdateServerByUuidData = Server;

export interface UpdateServerByUuidParams {
  /** Server UUID */
  uuid: string;
}

/** Server updated. */
export interface UpdateServerByUuidPayload {
  /** The description of the server. */
  description?: string;
  /** Instant validate. */
  instant_validate?: boolean;
  /** The IP of the server. */
  ip?: string;
  /** Is build server. */
  is_build_server?: boolean;
  /** The name of the server. */
  name?: string;
  /** The port of the server. */
  port?: number;
  /** The UUID of the private key. */
  private_key_uuid?: string;
  /** The proxy type. */
  proxy_type?: UpdateServerByUuidProxyTypeEnum;
  /** The user of the server. */
  user?: string;
}

/** The proxy type. */
export enum UpdateServerByUuidProxyTypeEnum {
  Traefik = "traefik",
  Caddy = "caddy",
  None = "none",
}

export interface UpdateServiceByUuidData {
  /** Service domains. */
  domains?: string[];
  /** Service UUID. */
  uuid?: string;
}

export type UpdateServiceByUuidError = {
  conflicts?: {
    /** @example "example.com" */
    domain?: string;
    /** @example "Domain example.com is already in use by application 'My Application'" */
    message?: string;
    /** @example "My Application" */
    resource_name?: string;
    /** @example "application" */
    resource_type?: UpdateServiceByUuidResourceTypeEnum;
    /** @example "abc123-def456" */
    resource_uuid?: string | null;
  }[];
  /** @example "Domain conflicts detected. Use force_domain_override=true to proceed." */
  message?: string;
  /** @example "Using the same domain for multiple resources can cause routing conflicts and unpredictable behavior." */
  warning?: string;
};

export interface UpdateServiceByUuidParams {
  /** UUID of the service. */
  uuid: string;
}

/** Service updated. */
export interface UpdateServiceByUuidPayload {
  /**
   * Connect the service to the predefined docker network.
   * @default false
   */
  connect_to_docker_network?: boolean;
  /** The service description. */
  description?: string;
  /** The destination UUID. */
  destination_uuid?: string;
  /** The base64 encoded Docker Compose content. */
  docker_compose_raw?: string;
  /** The environment name. */
  environment_name?: string;
  /** The environment UUID. */
  environment_uuid?: string;
  /**
   * Force domain override even if conflicts are detected.
   * @default false
   */
  force_domain_override?: boolean;
  /** The flag to indicate if the service should be deployed instantly. */
  instant_deploy?: boolean;
  /** The service name. */
  name?: string;
  /** The project UUID. */
  project_uuid?: string;
  /** The server UUID. */
  server_uuid?: string;
  /** Array of URLs to be applied to containers of a service. */
  urls?: {
    /** The service name as defined in docker-compose. */
    name?: string;
    /** Comma-separated list of URLs (e.g. "http://app.coolify.io,https://app2.coolify.io"). */
    url?: string;
  }[];
}

/** @example "application" */
export enum UpdateServiceByUuidResourceTypeEnum {
  Application = "application",
  Service = "service",
  Instance = "instance",
}

/** User model */
export interface User {
  /** The date when the user was created. */
  created_at?: string;
  /** The user email. */
  email?: string;
  /** The date when the user email was verified. */
  email_verified_at?: string;
  /** The flag to force the user to reset the password. */
  force_password_reset?: boolean;
  /** The user identifier in the database. */
  id?: number;
  /** The flag to receive marketing emails. */
  marketing_emails?: boolean;
  /** The user name. */
  name?: string;
  /** The date when the user two factor was confirmed. */
  two_factor_confirmed_at?: string;
  /** The date when the user was updated. */
  updated_at?: string;
}

export interface ValidateCloudTokenByUuidData {
  /** @example "Token is valid." */
  message?: string;
  /** @example true */
  valid?: boolean;
}

export interface ValidateCloudTokenByUuidParams {
  /** Token UUID */
  uuid: string;
}

export interface ValidateServerByUuidData {
  /** @example "Validation started." */
  message?: string;
}

export interface ValidateServerByUuidParams {
  /** Server UUID */
  uuid: string;
}

export type VersionData = string;
