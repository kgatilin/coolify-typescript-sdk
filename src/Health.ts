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

import { HealthcheckData } from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Health<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Healthcheck endpoint.
   *
   * @name Healthcheck
   * @summary Healthcheck
   * @request GET:/health
   */
  healthcheck = (params: RequestParams = {}) =>
    this.request<
      HealthcheckData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/health`,
      method: "GET",
      ...params,
    });
}
