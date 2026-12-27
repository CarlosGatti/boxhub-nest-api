import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDisplayProfileWhereUniqueInput } from './csp-display-profile-where-unique.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileCreateInput } from './csp-display-profile-create.input';
import { CspDisplayProfileUpdateInput } from './csp-display-profile-update.input';

@ArgsType()
export class UpsertOneCspDisplayProfileArgs {

    @Field(() => CspDisplayProfileWhereUniqueInput, {nullable:false})
    @Type(() => CspDisplayProfileWhereUniqueInput)
    where!: Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspDisplayProfileCreateInput, {nullable:false})
    @Type(() => CspDisplayProfileCreateInput)
    create!: CspDisplayProfileCreateInput;

    @Field(() => CspDisplayProfileUpdateInput, {nullable:false})
    @Type(() => CspDisplayProfileUpdateInput)
    update!: CspDisplayProfileUpdateInput;
}
