import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleRevisionCount {

    @Field(() => Int, {nullable:false})
    childRevisions?: number;

    @Field(() => Int, {nullable:false})
    assignments?: number;

    @Field(() => Int, {nullable:false})
    absences?: number;

    @Field(() => Int, {nullable:false})
    replacements?: number;

    @Field(() => Int, {nullable:false})
    auditEvents?: number;

    @Field(() => Int, {nullable:false})
    idempotencyKeys?: number;
}
