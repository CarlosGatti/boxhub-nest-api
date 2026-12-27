import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacility } from '../csp-operations-facility/csp-operations-facility.model';
import { User } from '../user/user.model';
import { CspShiftHandoffRequest } from '../csp-shift-handoff-request/csp-shift-handoff-request.model';
import { CspShiftHandoffCount } from './csp-shift-handoff-count.output';

@ObjectType()
export class CspShiftHandoff {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    fromShiftCode!: string;

    @Field(() => String, {nullable:false})
    toShiftCode!: string;

    @Field(() => Date, {nullable:false})
    handoffAt!: Date;

    @Field(() => Int, {nullable:true})
    acknowledgedByUserId!: number | null;

    @Field(() => Date, {nullable:true})
    acknowledgedAt!: Date | null;

    @Field(() => String, {nullable:true})
    note!: string | null;

    @Field(() => CspOperationsFacility, {nullable:false})
    facility?: CspOperationsFacility;

    @Field(() => User, {nullable:true})
    acknowledgedBy?: User | null;

    @Field(() => [CspShiftHandoffRequest], {nullable:true})
    requestLinks?: Array<CspShiftHandoffRequest>;

    @Field(() => CspShiftHandoffCount, {nullable:false})
    _count?: CspShiftHandoffCount;
}
