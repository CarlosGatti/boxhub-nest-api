import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentCreateInput } from './csp-housing-assignment-create.input';
import { CspHousingAssignmentUpdateInput } from './csp-housing-assignment-update.input';

@ArgsType()
export class UpsertOneCspHousingAssignmentArgs {

    @Field(() => CspHousingAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspHousingAssignmentCreateInput, {nullable:false})
    @Type(() => CspHousingAssignmentCreateInput)
    create!: CspHousingAssignmentCreateInput;

    @Field(() => CspHousingAssignmentUpdateInput, {nullable:false})
    @Type(() => CspHousingAssignmentUpdateInput)
    update!: CspHousingAssignmentUpdateInput;
}
