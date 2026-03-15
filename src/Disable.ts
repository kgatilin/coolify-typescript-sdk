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

import { DisableApiData, DisableApiError } from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Disable<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Disable API (only with root permissions).
   *
   * @name DisableApi
   * @summary Disable API
   * @request GET:/disable
   * @secure
   */
  disableApi = (params: RequestParams = {}) =>
    this.request<DisableApiData, DisableApiError>({
      path: `/disable`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
}
