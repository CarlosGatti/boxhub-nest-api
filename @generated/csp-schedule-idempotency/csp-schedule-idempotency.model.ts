import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspScheduleRevision } from '../csp-schedule-revision/csp-schedule-revision.model';

@ObjectType()
export class CspScheduleIdempotency {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    key!: string;

    @Field(() => String, {nullable:true})
    revisionId!: string | null;

    @Field(() => String, {nullable:false})
    operation!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    result!: any | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => CspScheduleRevision, {nullable:true})
    revision?: CspScheduleRevision | null;
}
