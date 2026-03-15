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
  CreatePrivateKeyData,
  CreatePrivateKeyPayload,
  DeletePrivateKeyByUuidData,
  DeletePrivateKeyByUuidError,
  DeletePrivateKeyByUuidParams,
  GetPrivateKeyByUuidData,
  GetPrivateKeyByUuidParams,
  ListPrivateKeysData,
  UpdatePrivateKeyData,
  UpdatePrivateKeyPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Security<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description List all private keys.
   *
   * @tags Private Keys
   * @name ListPrivateKeys
   * @summary List
   * @request GET:/security/keys
   * @secure
   */
  listPrivateKeys = (params: RequestParams = {}) =>
    this.request<
      ListPrivateKeysData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/security/keys`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create a new private key.
   *
   * @tags Private Keys
   * @name CreatePrivateKey
   * @summary Create
   * @request POST:/security/keys
   * @secure
   */
  createPrivateKey = (
    data: CreatePrivateKeyPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreatePrivateKeyData,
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
      path: `/security/keys`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Update a private key.
   *
   * @tags Private Keys
   * @name UpdatePrivateKey
   * @summary Update
   * @request PATCH:/security/keys
   * @secure
   */
  updatePrivateKey = (
    data: UpdatePrivateKeyPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdatePrivateKeyData,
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
      path: `/security/keys`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get key by UUID.
   *
   * @tags Private Keys
   * @name GetPrivateKeyByUuid
   * @summary Get
   * @request GET:/security/keys/{uuid}
   * @secure
   */
  getPrivateKeyByUuid = (
    { uuid, ...query }: GetPrivateKeyByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetPrivateKeyByUuidData,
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
      path: `/security/keys/${uuid}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Delete a private key.
   *
   * @tags Private Keys
   * @name DeletePrivateKeyByUuid
   * @summary Delete
   * @request DELETE:/security/keys/{uuid}
   * @secure
   */
  deletePrivateKeyByUuid = (
    { uuid, ...query }: DeletePrivateKeyByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<DeletePrivateKeyByUuidData, DeletePrivateKeyByUuidError>({
      path: `/security/keys/${uuid}`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    });
}
