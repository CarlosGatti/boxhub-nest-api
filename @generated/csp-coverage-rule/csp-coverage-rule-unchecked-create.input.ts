import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@InputType()
export class CspCoverageRuleUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    postId!: string;

    @Field(() => String, {nullable:false})
    shiftTemplateId!: string;

    @Field(() => Int, {nullable:true})
    weekday?: number;

    @Field(() => Int, {nullable:false})
    requiredCount!: number;

    @Field(() => Date, {nullable:false})
    effectiveFrom!: Date | string;

    @Field(() => Date, {nullable:true})
    effectiveTo?: Date | string;

    @Field(() => Boolean, {nullable:true})
    needsReview?: boolean;

    @Field(() => Int, {nullable:true})
    version?: number;
}
