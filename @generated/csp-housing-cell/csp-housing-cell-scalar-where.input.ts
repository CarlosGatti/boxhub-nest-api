import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';

@InputType()
export class CspHousingCellScalarWhereInput {

    @Field(() => [CspHousingCellScalarWhereInput], {nullable:true})
    AND?: Array<CspHousingCellScalarWhereInput>;

    @Field(() => [CspHousingCellScalarWhereInput], {nullable:true})
    OR?: Array<CspHousingCellScalarWhereInput>;

    @Field(() => [CspHousingCellScalarWhereInput], {nullable:true})
    NOT?: Array<CspHousingCellScalarWhereInput>;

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
}
