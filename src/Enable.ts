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

import { EnableApiData, EnableApiError } from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Enable<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Enable API (only with root permissions).
   *
   * @name EnableApi
   * @summary Enable API
   * @request GET:/enable
   * @secure
   */
  enableApi = (params: RequestParams = {}) =>
    this.request<EnableApiData, EnableApiError>({
      path: `/enable`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
}
