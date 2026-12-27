import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierKind } from '../prisma/csp-housing-tier-kind.enum';
import { Int } from '@nestjs/graphql';
import { CspHousingCellUncheckedCreateNestedManyWithoutTierInput } from '../csp-housing-cell/csp-housing-cell-unchecked-create-nested-many-without-tier.input';

@InputType()
export class CspHousingTierUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    dayroomId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspHousingTierKind, {nullable:true})
    tierKind?: keyof typeof CspHousingTierKind;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => CspHousingCellUncheckedCreateNestedManyWithoutTierInput, {nullable:true})
    cells?: CspHousingCellUncheckedCreateNestedManyWithoutTierInput;
}
