import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterPositionCreateInput } from './csp-porter-position-create.input';
import { CspPorterPositionUpdateInput } from './csp-porter-position-update.input';

@ArgsType()
export class UpsertOneCspPorterPositionArgs {

    @Field(() => CspPorterPositionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterPositionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspPorterPositionCreateInput, {nullable:false})
    @Type(() => CspPorterPositionCreateInput)
    create!: CspPorterPositionCreateInput;

    @Field(() => CspPorterPositionUpdateInput, {nullable:false})
    @Type(() => CspPorterPositionUpdateInput)
    update!: CspPorterPositionUpdateInput;
}
