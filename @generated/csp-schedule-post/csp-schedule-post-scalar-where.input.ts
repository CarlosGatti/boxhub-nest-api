import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';

@InputType()
export class CspSchedulePostScalarWhereInput {

    @Field(() => [CspSchedulePostScalarWhereInput], {nullable:true})
    AND?: Array<CspSchedulePostScalarWhereInput>;

    @Field(() => [CspSchedulePostScalarWhereInput], {nullable:true})
    OR?: Array<CspSchedulePostScalarWhereInput>;

    @Field(() => [CspSchedulePostScalarWhereInput], {nullable:true})
    NOT?: Array<CspSchedulePostScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;
}
