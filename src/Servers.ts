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
  CreateHetznerServerData,
  CreateHetznerServerPayload,
  CreateServerData,
  CreateServerPayload,
  DeleteServerByUuidData,
  DeleteServerByUuidParams,
  GetDomainsByServerUuidData,
  GetDomainsByServerUuidParams,
  GetResourcesByServerUuidData,
  GetResourcesByServerUuidParams,
  GetServerByUuidData,
  GetServerByUuidParams,
  ListServersData,
  UpdateServerByUuidData,
  UpdateServerByUuidParams,
  UpdateServerByUuidPayload,
  ValidateServerByUuidData,
  ValidateServerByUuidParams,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Servers<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Create a new server on Hetzner and register it in Coolify.
   *
   * @tags Hetzner
   * @name CreateHetznerServer
   * @summary Create Hetzner Server
   * @request POST:/servers/hetzner
   * @secure
   */
  createHetznerServer = (
    data: CreateHetznerServerPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateHetznerServerData,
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
      | {
          /** @example "Rate limit exceeded. Please try again later." */
          message?: string;
        }
    >({
      path: `/servers/hetzner`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description List all servers.
   *
   * @tags Servers
   * @name ListServers
   * @summary List
   * @request GET:/servers
   * @secure
   */
  listServers = (params: RequestParams = {}) =>
    this.request<
      ListServersData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/servers`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create Server.
   *
   * @tags Servers
   * @name CreateServer
   * @summary Create
   * @request POST:/servers
   * @secure
   */
  createServer = (data: CreateServerPayload, params: RequestParams = {}) =>
    this.request<
      CreateServerData,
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
      path: `/servers`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get server by UUID.
   *
   * @tags Servers
   * @name GetServerByUuid
   * @summary Get
   * @request GET:/servers/{uuid}
   * @secure
   */
  getServerByUuid = (
    { uuid, ...query }: GetServerByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetServerByUuidData,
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
      path: `/servers/${uuid}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Delete server by UUID.
   *
   * @tags Servers
   * @name DeleteServerByUuid
   * @summary Delete
   * @request DELETE:/servers/{uuid}
   * @secure
   */
  deleteServerByUuid = (
    { uuid, ...query }: DeleteServerByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteServerByUuidData,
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
      path: `/servers/${uuid}`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update Server.
   *
   * @tags Servers
   * @name UpdateServerByUuid
   * @summary Update
   * @request PATCH:/servers/{uuid}
   * @secure
   */
  updateServerByUuid = (
    { uuid, ...query }: UpdateServerByUuidParams,
    data: UpdateServerByUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateServerByUuidData,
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
      path: `/servers/${uuid}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get resources by server.
   *
   * @tags Servers
   * @name GetResourcesByServerUuid
   * @summary Resources
   * @request GET:/servers/{uuid}/resources
   * @secure
   */
  getResourcesByServerUuid = (
    { uuid, ...query }: GetResourcesByServerUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetResourcesByServerUuidData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/servers/${uuid}/resources`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Get domains by server.
   *
   * @tags Servers
   * @name GetDomainsByServerUuid
   * @summary Domains
   * @request GET:/servers/{uuid}/domains
   * @secure
   */
  getDomainsByServerUuid = (
    { uuid, ...query }: GetDomainsByServerUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetDomainsByServerUuidData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/servers/${uuid}/domains`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Validate server by UUID.
   *
   * @tags Servers
   * @name ValidateServerByUuid
   * @summary Validate
   * @request GET:/servers/{uuid}/validate
   * @secure
   */
  validateServerByUuid = (
    { uuid, ...query }: ValidateServerByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ValidateServerByUuidData,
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
      path: `/servers/${uuid}/validate`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
}
