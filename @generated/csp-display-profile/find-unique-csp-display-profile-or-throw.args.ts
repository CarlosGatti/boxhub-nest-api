import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDisplayProfileWhereUniqueInput } from './csp-display-profile-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspDisplayProfileOrThrowArgs {

    @Field(() => CspDisplayProfileWhereUniqueInput, {nullable:false})
    @Type(() => CspDisplayProfileWhereUniqueInput)
    where!: Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>;
}
