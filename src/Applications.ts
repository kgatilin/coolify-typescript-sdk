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
  CreateDockercomposeApplicationData,
  CreateDockercomposeApplicationError,
  CreateDockercomposeApplicationPayload,
  CreateDockerfileApplicationData,
  CreateDockerfileApplicationError,
  CreateDockerfileApplicationPayload,
  CreateDockerimageApplicationData,
  CreateDockerimageApplicationError,
  CreateDockerimageApplicationPayload,
  CreateEnvByApplicationUuidData,
  CreateEnvByApplicationUuidParams,
  CreateEnvByApplicationUuidPayload,
  CreatePrivateDeployKeyApplicationData,
  CreatePrivateDeployKeyApplicationError,
  CreatePrivateDeployKeyApplicationPayload,
  CreatePrivateGithubAppApplicationData,
  CreatePrivateGithubAppApplicationError,
  CreatePrivateGithubAppApplicationPayload,
  CreatePublicApplicationData,
  CreatePublicApplicationError,
  CreatePublicApplicationPayload,
  CreateScheduledTaskByApplicationUuidData,
  CreateScheduledTaskByApplicationUuidParams,
  CreateScheduledTaskByApplicationUuidPayload,
  DeleteApplicationByUuidData,
  DeleteApplicationByUuidParams,
  DeleteEnvByApplicationUuidData,
  DeleteEnvByApplicationUuidParams,
  DeleteScheduledTaskByApplicationUuidData,
  DeleteScheduledTaskByApplicationUuidParams,
  GetApplicationByUuidData,
  GetApplicationByUuidParams,
  GetApplicationLogsByUuidData,
  GetApplicationLogsByUuidParams,
  ListApplicationsData,
  ListApplicationsParams,
  ListEnvsByApplicationUuidData,
  ListEnvsByApplicationUuidParams,
  ListScheduledTaskExecutionsByApplicationUuidData,
  ListScheduledTaskExecutionsByApplicationUuidParams,
  ListScheduledTasksByApplicationUuidData,
  ListScheduledTasksByApplicationUuidParams,
  RestartApplicationByUuidData,
  RestartApplicationByUuidParams,
  StartApplicationByUuidData,
  StartApplicationByUuidParams,
  StopApplicationByUuidData,
  StopApplicationByUuidParams,
  UpdateApplicationByUuidData,
  UpdateApplicationByUuidError,
  UpdateApplicationByUuidParams,
  UpdateApplicationByUuidPayload,
  UpdateEnvByApplicationUuidData,
  UpdateEnvByApplicationUuidParams,
  UpdateEnvByApplicationUuidPayload,
  UpdateEnvsByApplicationUuidData,
  UpdateEnvsByApplicationUuidParams,
  UpdateEnvsByApplicationUuidPayload,
  UpdateScheduledTaskByApplicationUuidData,
  UpdateScheduledTaskByApplicationUuidParams,
  UpdateScheduledTaskByApplicationUuidPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Applications<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description List all applications.
   *
   * @tags Applications
   * @name ListApplications
   * @summary List
   * @request GET:/applications
   * @secure
   */
  listApplications = (
    query: ListApplicationsParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ListApplicationsData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/applications`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create new application based on a public git repository.
   *
   * @tags Applications
   * @name CreatePublicApplication
   * @summary Create (Public)
   * @request POST:/applications/public
   * @secure
   */
  createPublicApplication = (
    data: CreatePublicApplicationPayload,
    params: RequestParams = {},
  ) =>
    this.request<CreatePublicApplicationData, CreatePublicApplicationError>({
      path: `/applications/public`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Create new application based on a private repository through a Github App.
   *
   * @tags Applications
   * @name CreatePrivateGithubAppApplication
   * @summary Create (Private - GH App)
   * @request POST:/applications/private-github-app
   * @secure
   */
  createPrivateGithubAppApplication = (
    data: CreatePrivateGithubAppApplicationPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreatePrivateGithubAppApplicationData,
      CreatePrivateGithubAppApplicationError
    >({
      path: `/applications/private-github-app`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Create new application based on a private repository through a Deploy Key.
   *
   * @tags Applications
   * @name CreatePrivateDeployKeyApplication
   * @summary Create (Private - Deploy Key)
   * @request POST:/applications/private-deploy-key
   * @secure
   */
  createPrivateDeployKeyApplication = (
    data: CreatePrivateDeployKeyApplicationPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreatePrivateDeployKeyApplicationData,
      CreatePrivateDeployKeyApplicationError
    >({
      path: `/applications/private-deploy-key`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Create new application based on a simple Dockerfile (without git).
   *
   * @tags Applications
   * @name CreateDockerfileApplication
   * @summary Create (Dockerfile without git)
   * @request POST:/applications/dockerfile
   * @secure
   */
  createDockerfileApplication = (
    data: CreateDockerfileApplicationPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateDockerfileApplicationData,
      CreateDockerfileApplicationError
    >({
      path: `/applications/dockerfile`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Create new application based on a prebuilt docker image (without git).
   *
   * @tags Applications
   * @name CreateDockerimageApplication
   * @summary Create (Docker Image without git)
   * @request POST:/applications/dockerimage
   * @secure
   */
  createDockerimageApplication = (
    data: CreateDockerimageApplicationPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateDockerimageApplicationData,
      CreateDockerimageApplicationError
    >({
      path: `/applications/dockerimage`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Deprecated: Use POST /api/v1/services instead.
   *
   * @tags Applications
   * @name CreateDockercomposeApplication
   * @summary Create (Docker Compose)
   * @request POST:/applications/dockercompose
   * @deprecated
   * @secure
   */
  createDockercomposeApplication = (
    data: CreateDockercomposeApplicationPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateDockercomposeApplicationData,
      CreateDockercomposeApplicationError
    >({
      path: `/applications/dockercompose`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get application by UUID.
   *
   * @tags Applications
   * @name GetApplicationByUuid
   * @summary Get
   * @request GET:/applications/{uuid}
   * @secure
   */
  getApplicationByUuid = (
    { uuid, ...query }: GetApplicationByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetApplicationByUuidData,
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
      path: `/applications/${uuid}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Delete application by UUID.
   *
   * @tags Applications
   * @name DeleteApplicationByUuid
   * @summary Delete
   * @request DELETE:/applications/{uuid}
   * @secure
   */
  deleteApplicationByUuid = (
    { uuid, ...query }: DeleteApplicationByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteApplicationByUuidData,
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
      path: `/applications/${uuid}`,
      method: "DELETE",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update application by UUID.
   *
   * @tags Applications
   * @name UpdateApplicationByUuid
   * @summary Update
   * @request PATCH:/applications/{uuid}
   * @secure
   */
  updateApplicationByUuid = (
    { uuid, ...query }: UpdateApplicationByUuidParams,
    data: UpdateApplicationByUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<UpdateApplicationByUuidData, UpdateApplicationByUuidError>({
      path: `/applications/${uuid}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get application logs by UUID.
   *
   * @tags Applications
   * @name GetApplicationLogsByUuid
   * @summary Get application logs.
   * @request GET:/applications/{uuid}/logs
   * @secure
   */
  getApplicationLogsByUuid = (
    { uuid, ...query }: GetApplicationLogsByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetApplicationLogsByUuidData,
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
      path: `/applications/${uuid}/logs`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description List all envs by application UUID.
   *
   * @tags Applications
   * @name ListEnvsByApplicationUuid
   * @summary List Envs
   * @request GET:/applications/{uuid}/envs
   * @secure
   */
  listEnvsByApplicationUuid = (
    { uuid, ...query }: ListEnvsByApplicationUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ListEnvsByApplicationUuidData,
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
      path: `/applications/${uuid}/envs`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create env by application UUID.
   *
   * @tags Applications
   * @name CreateEnvByApplicationUuid
   * @summary Create Env
   * @request POST:/applications/{uuid}/envs
   * @secure
   */
  createEnvByApplicationUuid = (
    { uuid, ...query }: CreateEnvByApplicationUuidParams,
    data: CreateEnvByApplicationUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateEnvByApplicationUuidData,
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
      path: `/applications/${uuid}/envs`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Update env by application UUID.
   *
   * @tags Applications
   * @name UpdateEnvByApplicationUuid
   * @summary Update Env
   * @request PATCH:/applications/{uuid}/envs
   * @secure
   */
  updateEnvByApplicationUuid = (
    { uuid, ...query }: UpdateEnvByApplicationUuidParams,
    data: UpdateEnvByApplicationUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateEnvByApplicationUuidData,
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
      path: `/applications/${uuid}/envs`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Update multiple envs by application UUID.
   *
   * @tags Applications
   * @name UpdateEnvsByApplicationUuid
   * @summary Update Envs (Bulk)
   * @request PATCH:/applications/{uuid}/envs/bulk
   * @secure
   */
  updateEnvsByApplicationUuid = (
    { uuid, ...query }: UpdateEnvsByApplicationUuidParams,
    data: UpdateEnvsByApplicationUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateEnvsByApplicationUuidData,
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
      path: `/applications/${uuid}/envs/bulk`,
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
   * @tags Applications
   * @name DeleteEnvByApplicationUuid
   * @summary Delete Env
   * @request DELETE:/applications/{uuid}/envs/{env_uuid}
   * @secure
   */
  deleteEnvByApplicationUuid = (
    { uuid, envUuid, ...query }: DeleteEnvByApplicationUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteEnvByApplicationUuidData,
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
      path: `/applications/${uuid}/envs/${envUuid}`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Start application. `Post` request is also accepted.
   *
   * @tags Applications
   * @name StartApplicationByUuid
   * @summary Start
   * @request GET:/applications/{uuid}/start
   * @secure
   */
  startApplicationByUuid = (
    { uuid, ...query }: StartApplicationByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      StartApplicationByUuidData,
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
      path: `/applications/${uuid}/start`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Stop application. `Post` request is also accepted.
   *
   * @tags Applications
   * @name StopApplicationByUuid
   * @summary Stop
   * @request GET:/applications/{uuid}/stop
   * @secure
   */
  stopApplicationByUuid = (
    { uuid, ...query }: StopApplicationByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      StopApplicationByUuidData,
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
      path: `/applications/${uuid}/stop`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Restart application. `Post` request is also accepted.
   *
   * @tags Applications
   * @name RestartApplicationByUuid
   * @summary Restart
   * @request GET:/applications/{uuid}/restart
   * @secure
   */
  restartApplicationByUuid = (
    { uuid, ...query }: RestartApplicationByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      RestartApplicationByUuidData,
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
      path: `/applications/${uuid}/restart`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description List all scheduled tasks for an application.
   *
   * @tags Scheduled Tasks
   * @name ListScheduledTasksByApplicationUuid
   * @summary List Tasks
   * @request GET:/applications/{uuid}/scheduled-tasks
   * @secure
   */
  listScheduledTasksByApplicationUuid = (
    { uuid, ...query }: ListScheduledTasksByApplicationUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ListScheduledTasksByApplicationUuidData,
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/applications/${uuid}/scheduled-tasks`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create a new scheduled task for an application.
   *
   * @tags Scheduled Tasks
   * @name CreateScheduledTaskByApplicationUuid
   * @summary Create Task
   * @request POST:/applications/{uuid}/scheduled-tasks
   * @secure
   */
  createScheduledTaskByApplicationUuid = (
    { uuid, ...query }: CreateScheduledTaskByApplicationUuidParams,
    data: CreateScheduledTaskByApplicationUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateScheduledTaskByApplicationUuidData,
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
      path: `/applications/${uuid}/scheduled-tasks`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Delete a scheduled task for an application.
   *
   * @tags Scheduled Tasks
   * @name DeleteScheduledTaskByApplicationUuid
   * @summary Delete Task
   * @request DELETE:/applications/{uuid}/scheduled-tasks/{task_uuid}
   * @secure
   */
  deleteScheduledTaskByApplicationUuid = (
    { uuid, taskUuid, ...query }: DeleteScheduledTaskByApplicationUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteScheduledTaskByApplicationUuidData,
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/applications/${uuid}/scheduled-tasks/${taskUuid}`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update a scheduled task for an application.
   *
   * @tags Scheduled Tasks
   * @name UpdateScheduledTaskByApplicationUuid
   * @summary Update Task
   * @request PATCH:/applications/{uuid}/scheduled-tasks/{task_uuid}
   * @secure
   */
  updateScheduledTaskByApplicationUuid = (
    { uuid, taskUuid, ...query }: UpdateScheduledTaskByApplicationUuidParams,
    data: UpdateScheduledTaskByApplicationUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateScheduledTaskByApplicationUuidData,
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
      path: `/applications/${uuid}/scheduled-tasks/${taskUuid}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description List all executions for a scheduled task on an application.
   *
   * @tags Scheduled Tasks
   * @name ListScheduledTaskExecutionsByApplicationUuid
   * @summary List Executions
   * @request GET:/applications/{uuid}/scheduled-tasks/{task_uuid}/executions
   * @secure
   */
  listScheduledTaskExecutionsByApplicationUuid = (
    {
      uuid,
      taskUuid,
      ...query
    }: ListScheduledTaskExecutionsByApplicationUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ListScheduledTaskExecutionsByApplicationUuidData,
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/applications/${uuid}/scheduled-tasks/${taskUuid}/executions`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
}
