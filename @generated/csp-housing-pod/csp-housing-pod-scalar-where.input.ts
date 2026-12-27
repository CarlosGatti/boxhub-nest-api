import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';

@InputType()
export class CspHousingPodScalarWhereInput {

    @Field(() => [CspHousingPodScalarWhereInput], {nullable:true})
    AND?: Array<CspHousingPodScalarWhereInput>;

    @Field(() => [CspHousingPodScalarWhereInput], {nullable:true})
    OR?: Array<CspHousingPodScalarWhereInput>;

    @Field(() => [CspHousingPodScalarWhereInput], {nullable:true})
    NOT?: Array<CspHousingPodScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;
}
