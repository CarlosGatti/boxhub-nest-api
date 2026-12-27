import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspPorterPositionOrThrowArgs {

    @Field(() => CspPorterPositionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterPositionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>;
}
