import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspHousingTierKindFilter } from '../prisma/enum-csp-housing-tier-kind-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';

@InputType()
export class CspHousingTierScalarWhereInput {

    @Field(() => [CspHousingTierScalarWhereInput], {nullable:true})
    AND?: Array<CspHousingTierScalarWhereInput>;

    @Field(() => [CspHousingTierScalarWhereInput], {nullable:true})
    OR?: Array<CspHousingTierScalarWhereInput>;

    @Field(() => [CspHousingTierScalarWhereInput], {nullable:true})
    NOT?: Array<CspHousingTierScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    dayroomId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => EnumCspHousingTierKindFilter, {nullable:true})
    tierKind?: EnumCspHousingTierKindFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;
}
