import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplayProfileUpdateInput } from './csp-display-profile-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspDisplayProfileWhereUniqueInput } from './csp-display-profile-where-unique.input';

@ArgsType()
export class UpdateOneCspDisplayProfileArgs {

    @Field(() => CspDisplayProfileUpdateInput, {nullable:false})
    @Type(() => CspDisplayProfileUpdateInput)
    data!: CspDisplayProfileUpdateInput;

    @Field(() => CspDisplayProfileWhereUniqueInput, {nullable:false})
    @Type(() => CspDisplayProfileWhereUniqueInput)
    where!: Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>;
}
