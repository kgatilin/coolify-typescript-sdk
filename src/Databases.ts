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

import {
  CreateDatabaseBackupData,
  CreateDatabaseBackupParams,
  CreateDatabaseBackupPayload,
  CreateDatabaseClickhouseData,
  CreateDatabaseClickhousePayload,
  CreateDatabaseDragonflyData,
  CreateDatabaseDragonflyPayload,
  CreateDatabaseKeydbData,
  CreateDatabaseKeydbPayload,
  CreateDatabaseMariadbData,
  CreateDatabaseMariadbPayload,
  CreateDatabaseMongodbData,
  CreateDatabaseMongodbPayload,
  CreateDatabaseMysqlData,
  CreateDatabaseMysqlPayload,
  CreateDatabasePostgresqlData,
  CreateDatabasePostgresqlPayload,
  CreateDatabaseRedisData,
  CreateDatabaseRedisPayload,
  DeleteBackupConfigurationByUuidData,
  DeleteBackupConfigurationByUuidError,
  DeleteBackupConfigurationByUuidParams,
  DeleteBackupExecutionByUuidData,
  DeleteBackupExecutionByUuidError,
  DeleteBackupExecutionByUuidParams,
  DeleteDatabaseByUuidData,
  DeleteDatabaseByUuidParams,
  GetDatabaseBackupsByUuidData,
  GetDatabaseBackupsByUuidParams,
  GetDatabaseByUuidData,
  GetDatabaseByUuidParams,
  ListBackupExecutionsData,
  ListBackupExecutionsParams,
  ListDatabasesData,
  RestartDatabaseByUuidData,
  RestartDatabaseByUuidParams,
  StartDatabaseByUuidData,
  StartDatabaseByUuidParams,
  StopDatabaseByUuidData,
  StopDatabaseByUuidParams,
  UpdateDatabaseBackupData,
  UpdateDatabaseBackupParams,
  UpdateDatabaseBackupPayload,
  UpdateDatabaseByUuidData,
  UpdateDatabaseByUuidParams,
  UpdateDatabaseByUuidPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Databases<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description List all databases.
   *
   * @tags Databases
   * @name ListDatabases
   * @summary List
   * @request GET:/databases
   * @secure
   */
  listDatabases = (params: RequestParams = {}) =>
    this.request<
      ListDatabasesData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/databases`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Get backups details by database UUID.
   *
   * @tags Databases
   * @name GetDatabaseBackupsByUuid
   * @summary Get
   * @request GET:/databases/{uuid}/backups
   * @secure
   */
  getDatabaseBackupsByUuid = (
    { uuid, ...query }: GetDatabaseBackupsByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetDatabaseBackupsByUuidData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/databases/${uuid}/backups`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create a new scheduled backup configuration for a database
   *
   * @tags Databases
   * @name CreateDatabaseBackup
   * @summary Create Backup
   * @request POST:/databases/{uuid}/backups
   * @secure
   */
  createDatabaseBackup = (
    { uuid, ...query }: CreateDatabaseBackupParams,
    data: CreateDatabaseBackupPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateDatabaseBackupData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/databases/${uuid}/backups`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get database by UUID.
   *
   * @tags Databases
   * @name GetDatabaseByUuid
   * @summary Get
   * @request GET:/databases/{uuid}
   * @secure
   */
  getDatabaseByUuid = (
    { uuid, ...query }: GetDatabaseByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetDatabaseByUuidData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/databases/${uuid}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Delete database by UUID.
   *
   * @tags Databases
   * @name DeleteDatabaseByUuid
   * @summary Delete
   * @request DELETE:/databases/{uuid}
   * @secure
   */
  deleteDatabaseByUuid = (
    { uuid, ...query }: DeleteDatabaseByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteDatabaseByUuidData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/databases/${uuid}`,
      method: "DELETE",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update database by UUID.
   *
   * @tags Databases
   * @name UpdateDatabaseByUuid
   * @summary Update
   * @request PATCH:/databases/{uuid}
   * @secure
   */
  updateDatabaseByUuid = (
    { uuid, ...query }: UpdateDatabaseByUuidParams,
    data: UpdateDatabaseByUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateDatabaseByUuidData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/databases/${uuid}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Deletes a backup configuration and all its executions.
   *
   * @tags Databases
   * @name DeleteBackupConfigurationByUuid
   * @summary Delete backup configuration
   * @request DELETE:/databases/{uuid}/backups/{scheduled_backup_uuid}
   * @secure
   */
  deleteBackupConfigurationByUuid = (
    {
      uuid,
      scheduledBackupUuid,
      ...query
    }: DeleteBackupConfigurationByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteBackupConfigurationByUuidData,
      DeleteBackupConfigurationByUuidError
    >({
      path: `/databases/${uuid}/backups/${scheduledBackupUuid}`,
      method: "DELETE",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update a specific backup configuration for a given database, identified by its UUID and the backup ID
   *
   * @tags Databases
   * @name UpdateDatabaseBackup
   * @summary Update
   * @request PATCH:/databases/{uuid}/backups/{scheduled_backup_uuid}
   * @secure
   */
  updateDatabaseBackup = (
    { uuid, scheduledBackupUuid, ...query }: UpdateDatabaseBackupParams,
    data: UpdateDatabaseBackupPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateDatabaseBackupData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/databases/${uuid}/backups/${scheduledBackupUuid}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Create a new PostgreSQL database.
   *
   * @tags Databases
   * @name CreateDatabasePostgresql
   * @summary Create (PostgreSQL)
   * @request POST:/databases/postgresql
   * @secure
   */
  createDatabasePostgresql = (
    data: CreateDatabasePostgresqlPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateDatabasePostgresqlData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/databases/postgresql`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Create a new Clickhouse database.
   *
   * @tags Databases
   * @name CreateDatabaseClickhouse
   * @summary Create (Clickhouse)
   * @request POST:/databases/clickhouse
   * @secure
   */
  createDatabaseClickhouse = (
    data: CreateDatabaseClickhousePayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateDatabaseClickhouseData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/databases/clickhouse`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Create a new DragonFly database.
   *
   * @tags Databases
   * @name CreateDatabaseDragonfly
   * @summary Create (DragonFly)
   * @request POST:/databases/dragonfly
   * @secure
   */
  createDatabaseDragonfly = (
    data: CreateDatabaseDragonflyPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateDatabaseDragonflyData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/databases/dragonfly`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Create a new Redis database.
   *
   * @tags Databases
   * @name CreateDatabaseRedis
   * @summary Create (Redis)
   * @request POST:/databases/redis
   * @secure
   */
  createDatabaseRedis = (
    data: CreateDatabaseRedisPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateDatabaseRedisData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/databases/redis`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Create a new KeyDB database.
   *
   * @tags Databases
   * @name CreateDatabaseKeydb
   * @summary Create (KeyDB)
   * @request POST:/databases/keydb
   * @secure
   */
  createDatabaseKeydb = (
    data: CreateDatabaseKeydbPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateDatabaseKeydbData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/databases/keydb`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Create a new MariaDB database.
   *
   * @tags Databases
   * @name CreateDatabaseMariadb
   * @summary Create (MariaDB)
   * @request POST:/databases/mariadb
   * @secure
   */
  createDatabaseMariadb = (
    data: CreateDatabaseMariadbPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateDatabaseMariadbData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/databases/mariadb`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Create a new MySQL database.
   *
   * @tags Databases
   * @name CreateDatabaseMysql
   * @summary Create (MySQL)
   * @request POST:/databases/mysql
   * @secure
   */
  createDatabaseMysql = (
    data: CreateDatabaseMysqlPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateDatabaseMysqlData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/databases/mysql`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Create a new MongoDB database.
   *
   * @tags Databases
   * @name CreateDatabaseMongodb
   * @summary Create (MongoDB)
   * @request POST:/databases/mongodb
   * @secure
   */
  createDatabaseMongodb = (
    data: CreateDatabaseMongodbPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateDatabaseMongodbData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/databases/mongodb`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Deletes a specific backup execution.
   *
   * @tags Databases
   * @name DeleteBackupExecutionByUuid
   * @summary Delete backup execution
   * @request DELETE:/databases/{uuid}/backups/{scheduled_backup_uuid}/executions/{execution_uuid}
   * @secure
   */
  deleteBackupExecutionByUuid = (
    {
      uuid,
      scheduledBackupUuid,
      executionUuid,
      ...query
    }: DeleteBackupExecutionByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteBackupExecutionByUuidData,
      DeleteBackupExecutionByUuidError
    >({
      path: `/databases/${uuid}/backups/${scheduledBackupUuid}/executions/${executionUuid}`,
      method: "DELETE",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Get all executions for a specific backup configuration.
   *
   * @tags Databases
   * @name ListBackupExecutions
   * @summary List backup executions
   * @request GET:/databases/{uuid}/backups/{scheduled_backup_uuid}/executions
   * @secure
   */
  listBackupExecutions = (
    { uuid, scheduledBackupUuid, ...query }: ListBackupExecutionsParams,
    params: RequestParams = {},
  ) =>
    this.request<ListBackupExecutionsData, void>({
      path: `/databases/${uuid}/backups/${scheduledBackupUuid}/executions`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Start database. `Post` request is also accepted.
   *
   * @tags Databases
   * @name StartDatabaseByUuid
   * @summary Start
   * @request GET:/databases/{uuid}/start
   * @secure
   */
  startDatabaseByUuid = (
    { uuid, ...query }: StartDatabaseByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      StartDatabaseByUuidData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/databases/${uuid}/start`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Stop database. `Post` request is also accepted.
   *
   * @tags Databases
   * @name StopDatabaseByUuid
   * @summary Stop
   * @request GET:/databases/{uuid}/stop
   * @secure
   */
  stopDatabaseByUuid = (
    { uuid, ...query }: StopDatabaseByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      StopDatabaseByUuidData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/databases/${uuid}/stop`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Restart database. `Post` request is also accepted.
   *
   * @tags Databases
   * @name RestartDatabaseByUuid
   * @summary Restart
   * @request GET:/databases/{uuid}/restart
   * @secure
   */
  restartDatabaseByUuid = (
    { uuid, ...query }: RestartDatabaseByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      RestartDatabaseByUuidData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/databases/${uuid}/restart`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
}
