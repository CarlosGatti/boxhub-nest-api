import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutAreasInput } from './csp-operations-facility-update-without-areas.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutAreasInput } from './csp-operations-facility-create-without-areas.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutAreasInput {

    @Field(() => CspOperationsFacilityUpdateWithoutAreasInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutAreasInput)
    update!: CspOperationsFacilityUpdateWithoutAreasInput;

    @Field(() => CspOperationsFacilityCreateWithoutAreasInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutAreasInput)
    create!: CspOperationsFacilityCreateWithoutAreasInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}
