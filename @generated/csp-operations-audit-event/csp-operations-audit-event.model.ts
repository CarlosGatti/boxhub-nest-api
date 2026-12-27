import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspOperationsFacility } from '../csp-operations-facility/csp-operations-facility.model';
import { User } from '../user/user.model';

@ObjectType()
export class CspOperationsAuditEvent {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => Int, {nullable:false})
    actorUserId!: number;

    @Field(() => String, {nullable:false})
    action!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    payload!: any | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => CspOperationsFacility, {nullable:false})
    facility?: CspOperationsFacility;

    @Field(() => User, {nullable:false})
    actor?: User;
}
