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
  GetCurrentTeamData,
  GetCurrentTeamMembersData,
  GetMembersByTeamIdData,
  GetMembersByTeamIdParams,
  GetTeamByIdData,
  GetTeamByIdParams,
  ListTeamsData,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Teams<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Get all teams.
   *
   * @tags Teams
   * @name ListTeams
   * @summary List
   * @request GET:/teams
   * @secure
   */
  listTeams = (params: RequestParams = {}) =>
    this.request<
      ListTeamsData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/teams`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Get team by TeamId.
   *
   * @tags Teams
   * @name GetTeamById
   * @summary Get
   * @request GET:/teams/{id}
   * @secure
   */
  getTeamById = (
    { id, ...query }: GetTeamByIdParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetTeamByIdData,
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
      path: `/teams/${id}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Get members by TeamId.
   *
   * @tags Teams
   * @name GetMembersByTeamId
   * @summary Members
   * @request GET:/teams/{id}/members
   * @secure
   */
  getMembersByTeamId = (
    { id, ...query }: GetMembersByTeamIdParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetMembersByTeamIdData,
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
      path: `/teams/${id}/members`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Get currently authenticated team.
   *
   * @tags Teams
   * @name GetCurrentTeam
   * @summary Authenticated Team
   * @request GET:/teams/current
   * @secure
   */
  getCurrentTeam = (params: RequestParams = {}) =>
    this.request<
      GetCurrentTeamData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/teams/current`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Get currently authenticated team members.
   *
   * @tags Teams
   * @name GetCurrentTeamMembers
   * @summary Authenticated Team Members
   * @request GET:/teams/current/members
   * @secure
   */
  getCurrentTeamMembers = (params: RequestParams = {}) =>
    this.request<
      GetCurrentTeamMembersData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/teams/current/members`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
}
