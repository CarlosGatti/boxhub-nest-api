import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspShiftHandoff } from '../csp-shift-handoff/csp-shift-handoff.model';
import { CspDeescalationRequest } from '../csp-deescalation-request/csp-deescalation-request.model';

@ObjectType()
export class CspShiftHandoffRequest {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    handoffId!: string;

    @Field(() => String, {nullable:false})
    requestId!: string;

    @Field(() => CspShiftHandoff, {nullable:false})
    handoff?: CspShiftHandoff;

    @Field(() => CspDeescalationRequest, {nullable:false})
    request?: CspDeescalationRequest;
}
