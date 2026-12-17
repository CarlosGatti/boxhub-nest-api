import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';

@InputType()
export class CspScheduleCodeScalarWhereInput {

    @Field(() => [CspScheduleCodeScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleCodeScalarWhereInput>;

    @Field(() => [CspScheduleCodeScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleCodeScalarWhereInput>;

    @Field(() => [CspScheduleCodeScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleCodeScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => BoolFilter, {nullable:true})
    countsAsWork?: BoolFilter;

    @Field(() => BoolFilter, {nullable:true})
    needsReview?: BoolFilter;
}
