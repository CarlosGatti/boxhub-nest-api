import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierDayroomIdCodeCompoundUniqueInput } from './csp-housing-tier-dayroom-id-code-compound-unique.input';
import { CspHousingTierWhereInput } from './csp-housing-tier-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspHousingTierKindFilter } from '../prisma/enum-csp-housing-tier-kind-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { CspHousingDayroomRelationFilter } from '../csp-housing-dayroom/csp-housing-dayroom-relation-filter.input';
import { CspHousingCellListRelationFilter } from '../csp-housing-cell/csp-housing-cell-list-relation-filter.input';

@InputType()
export class CspHousingTierWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspHousingTierDayroomIdCodeCompoundUniqueInput, {nullable:true})
    dayroomId_code?: CspHousingTierDayroomIdCodeCompoundUniqueInput;

    @Field(() => [CspHousingTierWhereInput], {nullable:true})
    AND?: Array<CspHousingTierWhereInput>;

    @Field(() => [CspHousingTierWhereInput], {nullable:true})
    OR?: Array<CspHousingTierWhereInput>;

    @Field(() => [CspHousingTierWhereInput], {nullable:true})
    NOT?: Array<CspHousingTierWhereInput>;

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

    @Field(() => CspHousingDayroomRelationFilter, {nullable:true})
    dayroom?: CspHousingDayroomRelationFilter;

    @Field(() => CspHousingCellListRelationFilter, {nullable:true})
    cells?: CspHousingCellListRelationFilter;
}
