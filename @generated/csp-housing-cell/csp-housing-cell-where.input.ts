import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { CspHousingTierRelationFilter } from '../csp-housing-tier/csp-housing-tier-relation-filter.input';
import { CspHousingAssignmentListRelationFilter } from '../csp-housing-assignment/csp-housing-assignment-list-relation-filter.input';

@InputType()
export class CspHousingCellWhereInput {

    @Field(() => [CspHousingCellWhereInput], {nullable:true})
    AND?: Array<CspHousingCellWhereInput>;

    @Field(() => [CspHousingCellWhereInput], {nullable:true})
    OR?: Array<CspHousingCellWhereInput>;

    @Field(() => [CspHousingCellWhereInput], {nullable:true})
    NOT?: Array<CspHousingCellWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    tierId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    capacity?: IntFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;

    @Field(() => CspHousingTierRelationFilter, {nullable:true})
    tier?: CspHousingTierRelationFilter;

    @Field(() => CspHousingAssignmentListRelationFilter, {nullable:true})
    assignments?: CspHousingAssignmentListRelationFilter;
}
