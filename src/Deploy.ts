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
  DeployByTagOrUuidData,
  DeployByTagOrUuidParams,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Deploy<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Deploy by tag or uuid. `Post` request also accepted with `uuid` and `tag` json body.
   *
   * @tags Deployments
   * @name DeployByTagOrUuid
   * @summary Deploy
   * @request GET:/deploy
   * @secure
   */
  deployByTagOrUuid = (
    query: DeployByTagOrUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeployByTagOrUuidData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/deploy`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
}
