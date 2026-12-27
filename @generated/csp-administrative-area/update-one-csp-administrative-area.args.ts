import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAdministrativeAreaUpdateInput } from './csp-administrative-area-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspAdministrativeAreaWhereUniqueInput } from './csp-administrative-area-where-unique.input';

@ArgsType()
export class UpdateOneCspAdministrativeAreaArgs {

    @Field(() => CspAdministrativeAreaUpdateInput, {nullable:false})
    @Type(() => CspAdministrativeAreaUpdateInput)
    data!: CspAdministrativeAreaUpdateInput;

    @Field(() => CspAdministrativeAreaWhereUniqueInput, {nullable:false})
    @Type(() => CspAdministrativeAreaWhereUniqueInput)
    where!: Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>;
}
