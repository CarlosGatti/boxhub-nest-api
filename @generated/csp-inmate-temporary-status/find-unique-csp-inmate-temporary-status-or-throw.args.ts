import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspInmateTemporaryStatusWhereUniqueInput } from './csp-inmate-temporary-status-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspInmateTemporaryStatusOrThrowArgs {

    @Field(() => CspInmateTemporaryStatusWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateTemporaryStatusWhereUniqueInput, 'id'>;
}
