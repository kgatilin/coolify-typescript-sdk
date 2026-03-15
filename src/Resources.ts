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

import { ListResourcesData } from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Resources<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Get all resources.
   *
   * @tags Resources
   * @name ListResources
   * @summary List
   * @request GET:/resources
   * @secure
   */
  listResources = (params: RequestParams = {}) =>
    this.request<
      ListResourcesData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/resources`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
}
