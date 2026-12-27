import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutInmatesInput } from './csp-operations-facility-update-without-inmates.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutInmatesInput } from './csp-operations-facility-create-without-inmates.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutInmatesInput {

    @Field(() => CspOperationsFacilityUpdateWithoutInmatesInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutInmatesInput)
    update!: CspOperationsFacilityUpdateWithoutInmatesInput;

    @Field(() => CspOperationsFacilityCreateWithoutInmatesInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutInmatesInput)
    create!: CspOperationsFacilityCreateWithoutInmatesInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}
