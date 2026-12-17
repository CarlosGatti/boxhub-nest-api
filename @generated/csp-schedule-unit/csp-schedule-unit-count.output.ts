import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleUnitCount {

    @Field(() => Int, {nullable:false})
    members?: number;

    @Field(() => Int, {nullable:false})
    employees?: number;

    @Field(() => Int, {nullable:false})
    teams?: number;

    @Field(() => Int, {nullable:false})
    posts?: number;

    @Field(() => Int, {nullable:false})
    shiftTemplates?: number;

    @Field(() => Int, {nullable:false})
    scheduleCodes?: number;

    @Field(() => Int, {nullable:false})
    rotations?: number;

    @Field(() => Int, {nullable:false})
    coverageRules?: number;

    @Field(() => Int, {nullable:false})
    months?: number;

    @Field(() => Int, {nullable:false})
    importBatches?: number;
}
