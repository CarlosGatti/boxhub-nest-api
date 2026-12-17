import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleRotationMaxAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    unitId?: string;

    @Field(() => String, {nullable:true})
    teamId?: string;

    @Field(() => String, {nullable:true})
    label?: string;

    @Field(() => Date, {nullable:true})
    anchorDate?: Date | string;

    @Field(() => Date, {nullable:true})
    effectiveFrom?: Date | string;

    @Field(() => Date, {nullable:true})
    effectiveTo?: Date | string;

    @Field(() => Int, {nullable:true})
    version?: number;
}
