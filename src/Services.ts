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
  CreateEnvByServiceUuidData,
  CreateEnvByServiceUuidParams,
  CreateEnvByServiceUuidPayload,
  CreateScheduledTaskByServiceUuidData,
  CreateScheduledTaskByServiceUuidParams,
  CreateScheduledTaskByServiceUuidPayload,
  CreateServiceData,
  CreateServiceError,
  CreateServicePayload,
  DeleteEnvByServiceUuidData,
  DeleteEnvByServiceUuidParams,
  DeleteScheduledTaskByServiceUuidData,
  DeleteScheduledTaskByServiceUuidParams,
  DeleteServiceByUuidData,
  DeleteServiceByUuidParams,
  GetServiceByUuidData,
  GetServiceByUuidParams,
  ListEnvsByServiceUuidData,
  ListEnvsByServiceUuidParams,
  ListScheduledTaskExecutionsByServiceUuidData,
  ListScheduledTaskExecutionsByServiceUuidParams,
  ListScheduledTasksByServiceUuidData,
  ListScheduledTasksByServiceUuidParams,
  ListServicesData,
  RestartServiceByUuidData,
  RestartServiceByUuidParams,
  StartServiceByUuidData,
  StartServiceByUuidParams,
  StopServiceByUuidData,
  StopServiceByUuidParams,
  UpdateEnvByServiceUuidData,
  UpdateEnvByServiceUuidParams,
  UpdateEnvByServiceUuidPayload,
  UpdateEnvsByServiceUuidData,
  UpdateEnvsByServiceUuidParams,
  UpdateEnvsByServiceUuidPayload,
  UpdateScheduledTaskByServiceUuidData,
  UpdateScheduledTaskByServiceUuidParams,
  UpdateScheduledTaskByServiceUuidPayload,
  UpdateServiceByUuidData,
  UpdateServiceByUuidError,
  UpdateServiceByUuidParams,
  UpdateServiceByUuidPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Services<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description List all scheduled tasks for a service.
   *
   * @tags Scheduled Tasks
   * @name ListScheduledTasksByServiceUuid
   * @summary List Tasks
   * @request GET:/services/{uuid}/scheduled-tasks
   * @secure
   */
  listScheduledTasksByServiceUuid = (
    { uuid, ...query }: ListScheduledTasksByServiceUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ListScheduledTasksByServiceUuidData,
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/services/${uuid}/scheduled-tasks`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create a new scheduled task for a service.
   *
   * @tags Scheduled Tasks
   * @name CreateScheduledTaskByServiceUuid
   * @summary Create Task
   * @request POST:/services/{uuid}/scheduled-tasks
   * @secure
   */
  createScheduledTaskByServiceUuid = (
    { uuid, ...query }: CreateScheduledTaskByServiceUuidParams,
    data: CreateScheduledTaskByServiceUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateScheduledTaskByServiceUuidData,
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
      path: `/services/${uuid}/scheduled-tasks`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Delete a scheduled task for a service.
   *
   * @tags Scheduled Tasks
   * @name DeleteScheduledTaskByServiceUuid
   * @summary Delete Task
   * @request DELETE:/services/{uuid}/scheduled-tasks/{task_uuid}
   * @secure
   */
  deleteScheduledTaskByServiceUuid = (
    { uuid, taskUuid, ...query }: DeleteScheduledTaskByServiceUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteScheduledTaskByServiceUuidData,
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/services/${uuid}/scheduled-tasks/${taskUuid}`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update a scheduled task for a service.
   *
   * @tags Scheduled Tasks
   * @name UpdateScheduledTaskByServiceUuid
   * @summary Update Task
   * @request PATCH:/services/{uuid}/scheduled-tasks/{task_uuid}
   * @secure
   */
  updateScheduledTaskByServiceUuid = (
    { uuid, taskUuid, ...query }: UpdateScheduledTaskByServiceUuidParams,
    data: UpdateScheduledTaskByServiceUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateScheduledTaskByServiceUuidData,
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
      path: `/services/${uuid}/scheduled-tasks/${taskUuid}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description List all executions for a scheduled task on a service.
   *
   * @tags Scheduled Tasks
   * @name ListScheduledTaskExecutionsByServiceUuid
   * @summary List Executions
   * @request GET:/services/{uuid}/scheduled-tasks/{task_uuid}/executions
   * @secure
   */
  listScheduledTaskExecutionsByServiceUuid = (
    {
      uuid,
      taskUuid,
      ...query
    }: ListScheduledTaskExecutionsByServiceUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ListScheduledTaskExecutionsByServiceUuidData,
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/services/${uuid}/scheduled-tasks/${taskUuid}/executions`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description List all services.
   *
   * @tags Services
   * @name ListServices
   * @summary List
   * @request GET:/services
   * @secure
   */
  listServices = (params: RequestParams = {}) =>
    this.request<
      ListServicesData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/services`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create a one-click / custom service
   *
   * @tags Services
   * @name CreateService
   * @summary Create service
   * @request POST:/services
   * @secure
   */
  createService = (data: CreateServicePayload, params: RequestParams = {}) =>
    this.request<CreateServiceData, CreateServiceError>({
      path: `/services`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get service by UUID.
   *
   * @tags Services
   * @name GetServiceByUuid
   * @summary Get
   * @request GET:/services/{uuid}
   * @secure
   */
  getServiceByUuid = (
    { uuid, ...query }: GetServiceByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetServiceByUuidData,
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
      path: `/services/${uuid}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Delete service by UUID.
   *
   * @tags Services
   * @name DeleteServiceByUuid
   * @summary Delete
   * @request DELETE:/services/{uuid}
   * @secure
   */
  deleteServiceByUuid = (
    { uuid, ...query }: DeleteServiceByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteServiceByUuidData,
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
      path: `/services/${uuid}`,
      method: "DELETE",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update service by UUID.
   *
   * @tags Services
   * @name UpdateServiceByUuid
   * @summary Update
   * @request PATCH:/services/{uuid}
   * @secure
   */
  updateServiceByUuid = (
    { uuid, ...query }: UpdateServiceByUuidParams,
    data: UpdateServiceByUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<UpdateServiceByUuidData, UpdateServiceByUuidError>({
      path: `/services/${uuid}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description List all envs by service UUID.
   *
   * @tags Services
   * @name ListEnvsByServiceUuid
   * @summary List Envs
   * @request GET:/services/{uuid}/envs
   * @secure
   */
  listEnvsByServiceUuid = (
    { uuid, ...query }: ListEnvsByServiceUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ListEnvsByServiceUuidData,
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
      path: `/services/${uuid}/envs`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create env by service UUID.
   *
   * @tags Services
   * @name CreateEnvByServiceUuid
   * @summary Create Env
   * @request POST:/services/{uuid}/envs
   * @secure
   */
  createEnvByServiceUuid = (
    { uuid, ...query }: CreateEnvByServiceUuidParams,
    data: CreateEnvByServiceUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateEnvByServiceUuidData,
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
      path: `/services/${uuid}/envs`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Update env by service UUID.
   *
   * @tags Services
   * @name UpdateEnvByServiceUuid
   * @summary Update Env
   * @request PATCH:/services/{uuid}/envs
   * @secure
   */
  updateEnvByServiceUuid = (
    { uuid, ...query }: UpdateEnvByServiceUuidParams,
    data: UpdateEnvByServiceUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateEnvByServiceUuidData,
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
      path: `/services/${uuid}/envs`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Update multiple envs by service UUID.
   *
   * @tags Services
   * @name UpdateEnvsByServiceUuid
   * @summary Update Envs (Bulk)
   * @request PATCH:/services/{uuid}/envs/bulk
   * @secure
   */
  updateEnvsByServiceUuid = (
    { uuid, ...query }: UpdateEnvsByServiceUuidParams,
    data: UpdateEnvsByServiceUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateEnvsByServiceUuidData,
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
      path: `/services/${uuid}/envs/bulk`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Delete env by UUID.
   *
   * @tags Services
   * @name DeleteEnvByServiceUuid
   * @summary Delete Env
   * @request DELETE:/services/{uuid}/envs/{env_uuid}
   * @secure
   */
  deleteEnvByServiceUuid = (
    { uuid, envUuid, ...query }: DeleteEnvByServiceUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteEnvByServiceUuidData,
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
      path: `/services/${uuid}/envs/${envUuid}`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Start service. `Post` request is also accepted.
   *
   * @tags Services
   * @name StartServiceByUuid
   * @summary Start
   * @request GET:/services/{uuid}/start
   * @secure
   */
  startServiceByUuid = (
    { uuid, ...query }: StartServiceByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      StartServiceByUuidData,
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
      path: `/services/${uuid}/start`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Stop service. `Post` request is also accepted.
   *
   * @tags Services
   * @name StopServiceByUuid
   * @summary Stop
   * @request GET:/services/{uuid}/stop
   * @secure
   */
  stopServiceByUuid = (
    { uuid, ...query }: StopServiceByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      StopServiceByUuidData,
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
      path: `/services/${uuid}/stop`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Restart service. `Post` request is also accepted.
   *
   * @tags Services
   * @name RestartServiceByUuid
   * @summary Restart
   * @request GET:/services/{uuid}/restart
   * @secure
   */
  restartServiceByUuid = (
    { uuid, ...query }: RestartServiceByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      RestartServiceByUuidData,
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
      path: `/services/${uuid}/restart`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
}
