import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspAdministrativeAreaWhereUniqueInput } from './csp-administrative-area-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspAdministrativeAreaOrThrowArgs {

    @Field(() => CspAdministrativeAreaWhereUniqueInput, {nullable:false})
    @Type(() => CspAdministrativeAreaWhereUniqueInput)
    where!: Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>;
}
