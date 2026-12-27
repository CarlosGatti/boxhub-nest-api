import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingCellWhereUniqueInput } from './csp-housing-cell-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspHousingCellOrThrowArgs {

    @Field(() => CspHousingCellWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingCellWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>;
}
