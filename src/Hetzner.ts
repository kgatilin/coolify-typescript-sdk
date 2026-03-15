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
  GetHetznerImagesData,
  GetHetznerImagesParams,
  GetHetznerLocationsData,
  GetHetznerLocationsParams,
  GetHetznerServerTypesData,
  GetHetznerServerTypesParams,
  GetHetznerSshKeysData,
  GetHetznerSshKeysParams,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Hetzner<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Get all available Hetzner datacenter locations.
   *
   * @tags Hetzner
   * @name GetHetznerLocations
   * @summary Get Hetzner Locations
   * @request GET:/hetzner/locations
   * @secure
   */
  getHetznerLocations = (
    query: GetHetznerLocationsParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetHetznerLocationsData,
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/hetzner/locations`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Get all available Hetzner server types (instance sizes).
   *
   * @tags Hetzner
   * @name GetHetznerServerTypes
   * @summary Get Hetzner Server Types
   * @request GET:/hetzner/server-types
   * @secure
   */
  getHetznerServerTypes = (
    query: GetHetznerServerTypesParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetHetznerServerTypesData,
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/hetzner/server-types`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Get all available Hetzner system images (operating systems).
   *
   * @tags Hetzner
   * @name GetHetznerImages
   * @summary Get Hetzner Images
   * @request GET:/hetzner/images
   * @secure
   */
  getHetznerImages = (
    query: GetHetznerImagesParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetHetznerImagesData,
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/hetzner/images`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Get all SSH keys stored in the Hetzner account.
   *
   * @tags Hetzner
   * @name GetHetznerSshKeys
   * @summary Get Hetzner SSH Keys
   * @request GET:/hetzner/ssh-keys
   * @secure
   */
  getHetznerSshKeys = (
    query: GetHetznerSshKeysParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetHetznerSshKeysData,
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/hetzner/ssh-keys`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
}
