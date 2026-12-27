import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutPodsInput } from './csp-operations-facility-update-without-pods.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutPodsInput } from './csp-operations-facility-create-without-pods.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutPodsInput {

    @Field(() => CspOperationsFacilityUpdateWithoutPodsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutPodsInput)
    update!: CspOperationsFacilityUpdateWithoutPodsInput;

    @Field(() => CspOperationsFacilityCreateWithoutPodsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutPodsInput)
    create!: CspOperationsFacilityCreateWithoutPodsInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}
