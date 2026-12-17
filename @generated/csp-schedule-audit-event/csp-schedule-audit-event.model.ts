import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspScheduleRevision } from '../csp-schedule-revision/csp-schedule-revision.model';
import { User } from '../user/user.model';

@ObjectType()
export class CspScheduleAuditEvent {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:true})
    revisionId!: string | null;

    @Field(() => Int, {nullable:false})
    actorUserId!: number;

    @Field(() => String, {nullable:false})
    action!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    payload!: any | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => CspScheduleRevision, {nullable:true})
    revision?: CspScheduleRevision | null;

    @Field(() => User, {nullable:false})
    actor?: User;
}
