import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitCreateNestedOneWithoutRotationsInput } from '../csp-schedule-unit/csp-schedule-unit-create-nested-one-without-rotations.input';

@InputType()
export class CspScheduleRotationCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    teamId?: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Date, {nullable:false})
    anchorDate!: Date | string;

    @Field(() => GraphQLJSON, {nullable:false})
    pattern!: any;

    @Field(() => Date, {nullable:false})
    effectiveFrom!: Date | string;

    @Field(() => Date, {nullable:true})
    effectiveTo?: Date | string;

    @Field(() => Int, {nullable:true})
    version?: number;

    @Field(() => CspScheduleUnitCreateNestedOneWithoutRotationsInput, {nullable:false})
    unit!: CspScheduleUnitCreateNestedOneWithoutRotationsInput;
}
