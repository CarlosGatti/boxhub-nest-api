import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspDeescalationStatus } from '../prisma/csp-deescalation-status.enum';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacility } from '../csp-operations-facility/csp-operations-facility.model';
import { CspInmate } from '../csp-inmate/csp-inmate.model';
import { User } from '../user/user.model';
import { CspDeescalationRequestEvent } from '../csp-deescalation-request-event/csp-deescalation-request-event.model';
import { CspShiftHandoffRequest } from '../csp-shift-handoff-request/csp-shift-handoff-request.model';
import { CspDeescalationRequestCount } from './csp-deescalation-request-count.output';

@ObjectType()
export class CspDeescalationRequest {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    publicId!: string;

    @Field(() => String, {nullable:false})
    inmateId!: string;

    @Field(() => CspDeescalationStatus, {nullable:false,defaultValue:'REQUESTED'})
    status!: keyof typeof CspDeescalationStatus;

    @Field(() => Int, {nullable:false,defaultValue:0})
    lockVersion!: number;

    @Field(() => Date, {nullable:false})
    requestedAt!: Date;

    @Field(() => Int, {nullable:false})
    requestedByUserId!: number;

    @Field(() => String, {nullable:true})
    assignedTeamLabel!: string | null;

    @Field(() => Date, {nullable:true})
    reviewedAt!: Date | null;

    @Field(() => Date, {nullable:true})
    completedAt!: Date | null;

    @Field(() => String, {nullable:true})
    administrativeNote!: string | null;

    @Field(() => String, {nullable:true})
    createdShiftCode!: string | null;

    @Field(() => String, {nullable:true})
    responsibleTeamLabel!: string | null;

    @Field(() => CspOperationsFacility, {nullable:false})
    facility?: CspOperationsFacility;

    @Field(() => CspInmate, {nullable:false})
    inmate?: CspInmate;

    @Field(() => User, {nullable:false})
    requestedBy?: User;

    @Field(() => [CspDeescalationRequestEvent], {nullable:true})
    events?: Array<CspDeescalationRequestEvent>;

    @Field(() => [CspShiftHandoffRequest], {nullable:true})
    handoffLinks?: Array<CspShiftHandoffRequest>;

    @Field(() => CspDeescalationRequestCount, {nullable:false})
    _count?: CspDeescalationRequestCount;
}
