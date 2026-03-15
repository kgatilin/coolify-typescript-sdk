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
  CreateEnvironmentData,
  CreateEnvironmentParams,
  CreateEnvironmentPayload,
  CreateProjectData,
  CreateProjectPayload,
  DeleteEnvironmentData,
  DeleteEnvironmentParams,
  DeleteProjectByUuidData,
  DeleteProjectByUuidParams,
  GetEnvironmentByNameOrUuidData,
  GetEnvironmentByNameOrUuidParams,
  GetEnvironmentsData,
  GetEnvironmentsParams,
  GetProjectByUuidData,
  GetProjectByUuidParams,
  ListProjectsData,
  UpdateProjectByUuidData,
  UpdateProjectByUuidParams,
  UpdateProjectByUuidPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Projects<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description List projects.
   *
   * @tags Projects
   * @name ListProjects
   * @summary List
   * @request GET:/projects
   * @secure
   */
  listProjects = (params: RequestParams = {}) =>
    this.request<
      ListProjectsData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/projects`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create Project.
   *
   * @tags Projects
   * @name CreateProject
   * @summary Create
   * @request POST:/projects
   * @secure
   */
  createProject = (data: CreateProjectPayload, params: RequestParams = {}) =>
    this.request<
      CreateProjectData,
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
      path: `/projects`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get project by UUID.
   *
   * @tags Projects
   * @name GetProjectByUuid
   * @summary Get
   * @request GET:/projects/{uuid}
   * @secure
   */
  getProjectByUuid = (
    { uuid, ...query }: GetProjectByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetProjectByUuidData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | void
    >({
      path: `/projects/${uuid}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Delete project by UUID.
   *
   * @tags Projects
   * @name DeleteProjectByUuid
   * @summary Delete
   * @request DELETE:/projects/{uuid}
   * @secure
   */
  deleteProjectByUuid = (
    { uuid, ...query }: DeleteProjectByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteProjectByUuidData,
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
      path: `/projects/${uuid}`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update Project.
   *
   * @tags Projects
   * @name UpdateProjectByUuid
   * @summary Update
   * @request PATCH:/projects/{uuid}
   * @secure
   */
  updateProjectByUuid = (
    { uuid, ...query }: UpdateProjectByUuidParams,
    data: UpdateProjectByUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateProjectByUuidData,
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
      path: `/projects/${uuid}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get environment by name or UUID.
   *
   * @tags Projects
   * @name GetEnvironmentByNameOrUuid
   * @summary Environment
   * @request GET:/projects/{uuid}/{environment_name_or_uuid}
   * @secure
   */
  getEnvironmentByNameOrUuid = (
    { uuid, environmentNameOrUuid, ...query }: GetEnvironmentByNameOrUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetEnvironmentByNameOrUuidData,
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
      path: `/projects/${uuid}/${environmentNameOrUuid}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description List all environments in a project.
   *
   * @tags Projects
   * @name GetEnvironments
   * @summary List Environments
   * @request GET:/projects/{uuid}/environments
   * @secure
   */
  getEnvironments = (
    { uuid, ...query }: GetEnvironmentsParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetEnvironmentsData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | void
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/projects/${uuid}/environments`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create environment in project.
   *
   * @tags Projects
   * @name CreateEnvironment
   * @summary Create Environment
   * @request POST:/projects/{uuid}/environments
   * @secure
   */
  createEnvironment = (
    { uuid, ...query }: CreateEnvironmentParams,
    data: CreateEnvironmentPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateEnvironmentData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | void
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/projects/${uuid}/environments`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Delete environment by name or UUID. Environment must be empty.
   *
   * @tags Projects
   * @name DeleteEnvironment
   * @summary Delete Environment
   * @request DELETE:/projects/{uuid}/environments/{environment_name_or_uuid}
   * @secure
   */
  deleteEnvironment = (
    { uuid, environmentNameOrUuid, ...query }: DeleteEnvironmentParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteEnvironmentData,
      | void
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
      path: `/projects/${uuid}/environments/${environmentNameOrUuid}`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    });
}
