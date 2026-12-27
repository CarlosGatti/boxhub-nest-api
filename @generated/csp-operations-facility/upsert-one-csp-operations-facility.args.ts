import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateInput } from './csp-operations-facility-create.input';
import { CspOperationsFacilityUpdateInput } from './csp-operations-facility-update.input';

@ArgsType()
export class UpsertOneCspOperationsFacilityArgs {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateInput)
    create!: CspOperationsFacilityCreateInput;

    @Field(() => CspOperationsFacilityUpdateInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateInput)
    update!: CspOperationsFacilityUpdateInput;
}
