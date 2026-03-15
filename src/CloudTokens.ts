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
  CreateCloudTokenData,
  CreateCloudTokenPayload,
  DeleteCloudTokenByUuidData,
  DeleteCloudTokenByUuidParams,
  GetCloudTokenByUuidData,
  GetCloudTokenByUuidParams,
  ListCloudTokensData,
  UpdateCloudTokenByUuidData,
  UpdateCloudTokenByUuidParams,
  UpdateCloudTokenByUuidPayload,
  ValidateCloudTokenByUuidData,
  ValidateCloudTokenByUuidParams,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class CloudTokens<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description List all cloud provider tokens for the authenticated team.
   *
   * @tags Cloud Tokens
   * @name ListCloudTokens
   * @summary List Cloud Provider Tokens
   * @request GET:/cloud-tokens
   * @secure
   */
  listCloudTokens = (params: RequestParams = {}) =>
    this.request<
      ListCloudTokensData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/cloud-tokens`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create a new cloud provider token. The token will be validated before being stored.
   *
   * @tags Cloud Tokens
   * @name CreateCloudToken
   * @summary Create Cloud Provider Token
   * @request POST:/cloud-tokens
   * @secure
   */
  createCloudToken = (
    data: CreateCloudTokenPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateCloudTokenData,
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
      path: `/cloud-tokens`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get cloud provider token by UUID.
   *
   * @tags Cloud Tokens
   * @name GetCloudTokenByUuid
   * @summary Get Cloud Provider Token
   * @request GET:/cloud-tokens/{uuid}
   * @secure
   */
  getCloudTokenByUuid = (
    { uuid, ...query }: GetCloudTokenByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetCloudTokenByUuidData,
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/cloud-tokens/${uuid}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Delete cloud provider token by UUID. Cannot delete if token is used by any servers.
   *
   * @tags Cloud Tokens
   * @name DeleteCloudTokenByUuid
   * @summary Delete Cloud Provider Token
   * @request DELETE:/cloud-tokens/{uuid}
   * @secure
   */
  deleteCloudTokenByUuid = (
    { uuid, ...query }: DeleteCloudTokenByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteCloudTokenByUuidData,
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
      path: `/cloud-tokens/${uuid}`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update cloud provider token name.
   *
   * @tags Cloud Tokens
   * @name UpdateCloudTokenByUuid
   * @summary Update Cloud Provider Token
   * @request PATCH:/cloud-tokens/{uuid}
   * @secure
   */
  updateCloudTokenByUuid = (
    { uuid, ...query }: UpdateCloudTokenByUuidParams,
    data: UpdateCloudTokenByUuidPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateCloudTokenByUuidData,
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
      path: `/cloud-tokens/${uuid}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Validate a cloud provider token against the provider API.
   *
   * @tags Cloud Tokens
   * @name ValidateCloudTokenByUuid
   * @summary Validate Cloud Provider Token
   * @request POST:/cloud-tokens/{uuid}/validate
   * @secure
   */
  validateCloudTokenByUuid = (
    { uuid, ...query }: ValidateCloudTokenByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ValidateCloudTokenByUuidData,
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/cloud-tokens/${uuid}/validate`,
      method: "POST",
      secure: true,
      format: "json",
      ...params,
    });
}
