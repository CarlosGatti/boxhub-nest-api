import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterPositionUpdateInput } from './csp-porter-position-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';

@ArgsType()
export class UpdateOneCspPorterPositionArgs {

    @Field(() => CspPorterPositionUpdateInput, {nullable:false})
    @Type(() => CspPorterPositionUpdateInput)
    data!: CspPorterPositionUpdateInput;

    @Field(() => CspPorterPositionWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterPositionWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>;
}
