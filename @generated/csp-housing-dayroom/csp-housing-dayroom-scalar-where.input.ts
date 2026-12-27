import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';

@InputType()
export class CspHousingDayroomScalarWhereInput {

    @Field(() => [CspHousingDayroomScalarWhereInput], {nullable:true})
    AND?: Array<CspHousingDayroomScalarWhereInput>;

    @Field(() => [CspHousingDayroomScalarWhereInput], {nullable:true})
    OR?: Array<CspHousingDayroomScalarWhereInput>;

    @Field(() => [CspHousingDayroomScalarWhereInput], {nullable:true})
    NOT?: Array<CspHousingDayroomScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    podId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;
}
