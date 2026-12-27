import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { CspHousingPodRelationFilter } from '../csp-housing-pod/csp-housing-pod-relation-filter.input';
import { CspHousingTierListRelationFilter } from '../csp-housing-tier/csp-housing-tier-list-relation-filter.input';

@InputType()
export class CspHousingDayroomWhereInput {

    @Field(() => [CspHousingDayroomWhereInput], {nullable:true})
    AND?: Array<CspHousingDayroomWhereInput>;

    @Field(() => [CspHousingDayroomWhereInput], {nullable:true})
    OR?: Array<CspHousingDayroomWhereInput>;

    @Field(() => [CspHousingDayroomWhereInput], {nullable:true})
    NOT?: Array<CspHousingDayroomWhereInput>;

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

    @Field(() => CspHousingPodRelationFilter, {nullable:true})
    pod?: CspHousingPodRelationFilter;

    @Field(() => CspHousingTierListRelationFilter, {nullable:true})
    tiers?: CspHousingTierListRelationFilter;
}
