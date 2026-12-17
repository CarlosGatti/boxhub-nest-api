import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';

@InputType()
export class CspCoverageRuleScalarWhereInput {

    @Field(() => [CspCoverageRuleScalarWhereInput], {nullable:true})
    AND?: Array<CspCoverageRuleScalarWhereInput>;

    @Field(() => [CspCoverageRuleScalarWhereInput], {nullable:true})
    OR?: Array<CspCoverageRuleScalarWhereInput>;

    @Field(() => [CspCoverageRuleScalarWhereInput], {nullable:true})
    NOT?: Array<CspCoverageRuleScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    postId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    shiftTemplateId?: StringFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    weekday?: IntNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    requiredCount?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    effectiveFrom?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    effectiveTo?: DateTimeNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    needsReview?: BoolFilter;

    @Field(() => IntFilter, {nullable:true})
    version?: IntFilter;
}
