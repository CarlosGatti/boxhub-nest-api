import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotCreateManyFacilityInput } from './csp-accountability-snapshot-create-many-facility.input';
import { Type } from 'class-transformer';

@InputType()
export class CspAccountabilitySnapshotCreateManyFacilityInputEnvelope {

    @Field(() => [CspAccountabilitySnapshotCreateManyFacilityInput], {nullable:false})
    @Type(() => CspAccountabilitySnapshotCreateManyFacilityInput)
    data!: Array<CspAccountabilitySnapshotCreateManyFacilityInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
