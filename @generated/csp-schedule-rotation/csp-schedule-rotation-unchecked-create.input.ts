import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { Int } from '@nestjs/graphql';

@InputType()
export class CspScheduleRotationUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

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
}
