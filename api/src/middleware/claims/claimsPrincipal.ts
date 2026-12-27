import type {JWTPayload} from 'jose';
import {ExtraAuthorizationData} from './extraAuthorizationData.js';

/*
 * Contains JWT claims from the access token and extra values from a secondary user record
 * Provides a convenient object to inject into business logic, to make all user attributes available
 */
export class ClaimsPrincipal {

    private jwtClaims: JWTPayload;
    private extraClaims: ExtraAuthorizationData;

    public constructor(jwtClaims: JWTPayload, extraClaims: ExtraAuthorizationData) {
        this.jwtClaims = jwtClaims;
        this.extraClaims = extraClaims;
    }

    public getJwt(): JWTPayload {
        return this.jwtClaims;
    }

    public getExtraData(): ExtraAuthorizationData {
        return this.extraClaims;
    }
}
