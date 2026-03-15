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
  CancelDeploymentByUuidData,
  CancelDeploymentByUuidError,
  CancelDeploymentByUuidParams,
  GetDeploymentByUuidData,
  GetDeploymentByUuidParams,
  ListDeploymentsByAppUuidData,
  ListDeploymentsByAppUuidParams,
  ListDeploymentsData,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Deployments<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description List currently running deployments
   *
   * @tags Deployments
   * @name ListDeployments
   * @summary List
   * @request GET:/deployments
   * @secure
   */
  listDeployments = (params: RequestParams = {}) =>
    this.request<
      ListDeploymentsData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/deployments`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Get deployment by UUID.
   *
   * @tags Deployments
   * @name GetDeploymentByUuid
   * @summary Get
   * @request GET:/deployments/{uuid}
   * @secure
   */
  getDeploymentByUuid = (
    { uuid, ...query }: GetDeploymentByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetDeploymentByUuidData,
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
      path: `/deployments/${uuid}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Cancel a deployment by UUID.
   *
   * @tags Deployments
   * @name CancelDeploymentByUuid
   * @summary Cancel
   * @request POST:/deployments/{uuid}/cancel
   * @secure
   */
  cancelDeploymentByUuid = (
    { uuid, ...query }: CancelDeploymentByUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<CancelDeploymentByUuidData, CancelDeploymentByUuidError>({
      path: `/deployments/${uuid}/cancel`,
      method: "POST",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description List application deployments by using the app uuid
   *
   * @tags Deployments
   * @name ListDeploymentsByAppUuid
   * @summary List application deployments
   * @request GET:/deployments/applications/{uuid}
   * @secure
   */
  listDeploymentsByAppUuid = (
    { uuid, ...query }: ListDeploymentsByAppUuidParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ListDeploymentsByAppUuidData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/deployments/applications/${uuid}`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
}
