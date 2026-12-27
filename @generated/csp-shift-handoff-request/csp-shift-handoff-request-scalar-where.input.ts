import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';

@InputType()
export class CspShiftHandoffRequestScalarWhereInput {

    @Field(() => [CspShiftHandoffRequestScalarWhereInput], {nullable:true})
    AND?: Array<CspShiftHandoffRequestScalarWhereInput>;

    @Field(() => [CspShiftHandoffRequestScalarWhereInput], {nullable:true})
    OR?: Array<CspShiftHandoffRequestScalarWhereInput>;

    @Field(() => [CspShiftHandoffRequestScalarWhereInput], {nullable:true})
    NOT?: Array<CspShiftHandoffRequestScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    handoffId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    requestId?: StringFilter;
}
