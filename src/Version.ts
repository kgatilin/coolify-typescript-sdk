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

import { VersionData } from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Version<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Get Coolify version.
   *
   * @name Version
   * @summary Version
   * @request GET:/version
   * @secure
   */
  version = (params: RequestParams = {}) =>
    this.request<
      VersionData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/version`,
      method: "GET",
      secure: true,
      ...params,
    });
}
