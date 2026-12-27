import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspAdministrativeAreaWhereUniqueInput } from './csp-administrative-area-where-unique.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaCreateInput } from './csp-administrative-area-create.input';
import { CspAdministrativeAreaUpdateInput } from './csp-administrative-area-update.input';

@ArgsType()
export class UpsertOneCspAdministrativeAreaArgs {

    @Field(() => CspAdministrativeAreaWhereUniqueInput, {nullable:false})
    @Type(() => CspAdministrativeAreaWhereUniqueInput)
    where!: Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspAdministrativeAreaCreateInput, {nullable:false})
    @Type(() => CspAdministrativeAreaCreateInput)
    create!: CspAdministrativeAreaCreateInput;

    @Field(() => CspAdministrativeAreaUpdateInput, {nullable:false})
    @Type(() => CspAdministrativeAreaUpdateInput)
    update!: CspAdministrativeAreaUpdateInput;
}
